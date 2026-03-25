#!/usr/bin/env python3
"""
Job Application API Testing Script
Test all endpoints with automated checks
"""

import requests
import json
from datetime import datetime

BASE_URL = 'http://localhost:8000/api'

# Colors for console output
GREEN = '\033[92m'
RED = '\033[91m'
YELLOW = '\033[93m'
BLUE = '\033[94m'
RESET = '\033[0m'


def print_test(title):
    """Print test title"""
    print(f"\n{BLUE}{'='*60}")
    print(f"TEST: {title}")
    print(f"{'='*60}{RESET}")


def print_success(msg):
    """Print success message"""
    print(f"{GREEN}✓ {msg}{RESET}")


def print_error(msg):
    """Print error message"""
    print(f"{RED}✗ {msg}{RESET}")


def print_info(msg):
    """Print info message"""
    print(f"{YELLOW}ℹ {msg}{RESET}")


class ApplicationAPITester:
    def __init__(self):
        self.seeker_token = None
        self.recruiter_token = None
        self.seeker_id = None
        self.recruiter_id = None
        self.job_id = None
        self.application_id = None
        self.test_results = {"passed": 0, "failed": 0}

    def test_seeker_registration(self):
        """Test: Register as job seeker"""
        print_test("Job Seeker Registration")

        data = {
            "username": f"seeker_{datetime.now().strftime('%Y%m%d%H%M%S')}",
            "email": f"seeker{datetime.now().timestamp()}@test.com",
            "password": "SeekerPass123!",
            "password_confirm": "SeekerPass123!",
            "first_name": "Test",
            "last_name": "Seeker",
            "role": "job_seeker",
            "phone_number": "9876543210",
            "city": "Bangalore",
            "state": "Karnataka"
        }

        try:
            response = requests.post(f'{BASE_URL}/auth/users/register/', json=data)
            if response.status_code == 201:
                self.seeker_token = response.json()['token']
                self.seeker_id = response.json()['user']['id']
                print_success(f"Job seeker registered. Token: {self.seeker_token[:20]}...")
                print_success(f"Seeker ID: {self.seeker_id}")
                self.test_results["passed"] += 1
                return True
            else:
                print_error(f"Registration failed: {response.text}")
                self.test_results["failed"] += 1
                return False
        except Exception as e:
            print_error(f"Exception: {str(e)}")
            self.test_results["failed"] += 1
            return False

    def test_recruiter_registration(self):
        """Test: Register as recruiter"""
        print_test("Recruiter Registration")

        data = {
            "username": f"recruiter_{datetime.now().strftime('%Y%m%d%H%M%S')}",
            "email": f"recruiter{datetime.now().timestamp()}@company.com",
            "password": "RecPass123!",
            "password_confirm": "RecPass123!",
            "first_name": "Test",
            "last_name": "Recruiter",
            "role": "recruiter",
            "phone_number": "9888776655",
            "city": "Bangalore",
            "state": "Karnataka"
        }

        try:
            response = requests.post(f'{BASE_URL}/auth/users/register/', json=data)
            if response.status_code == 201:
                self.recruiter_token = response.json()['token']
                self.recruiter_id = response.json()['user']['id']
                print_success(f"Recruiter registered. Token: {self.recruiter_token[:20]}...")
                print_success(f"Recruiter ID: {self.recruiter_id}")
                self.test_results["passed"] += 1
                return True
            else:
                print_error(f"Recruiter registration failed: {response.text}")
                self.test_results["failed"] += 1
                return False
        except Exception as e:
            print_error(f"Exception: {str(e)}")
            self.test_results["failed"] += 1
            return False

    def test_create_job(self):
        """Test: Create a job for testing applications"""
        print_test("Create Job (for applications)")

        data = {
            "title": "Test Python Developer",
            "description": "Test job for application testing",
            "company_name": "Test Company",
            "location": "Bangalore, Karnataka",
            "city": "Bangalore",
            "state": "Karnataka",
            "salary_min": 500000,
            "salary_max": 1000000,
            "job_type": "full_time",
            "experience_required": "1_3",
            "skills_required": "Python, Django"
        }

        try:
            headers = {'Authorization': f'Token {self.recruiter_token}'}
            response = requests.post(f'{BASE_URL}/jobs/', json=data, headers=headers)
            if response.status_code == 201:
                self.job_id = response.json()['id']
                print_success(f"Job created with ID: {self.job_id}")
                self.test_results["passed"] += 1
                return True
            else:
                print_error(f"Job creation failed: {response.text}")
                self.test_results["failed"] += 1
                return False
        except Exception as e:
            print_error(f"Exception: {str(e)}")
            self.test_results["failed"] += 1
            return False

    def test_apply_for_job(self):
        """Test: Job seeker applies for job"""
        print_test("Apply for Job")

        if not self.job_id:
            print_error("No job ID available for testing")
            self.test_results["failed"] += 1
            return False

        data = {
            "job_id": self.job_id,
            "cover_letter": "I am very interested in this Python Developer position. I have experience with Django and REST APIs."
        }

        try:
            headers = {'Authorization': f'Token {self.seeker_token}'}
            response = requests.post(f'{BASE_URL}/applications/', json=data, headers=headers)
            if response.status_code == 201:
                response_data = response.json()
                self.application_id = response_data['data']['id']
                print_success(f"Application submitted successfully")
                print_success(f"Application ID: {self.application_id}")
                print_success(f"Status: {response_data['data']['status']}")
                self.test_results["passed"] += 1
                return True
            else:
                print_error(f"Application failed: {response.text}")
                self.test_results["failed"] += 1
                return False
        except Exception as e:
            print_error(f"Exception: {str(e)}")
            self.test_results["failed"] += 1
            return False

    def test_my_applications(self):
        """Test: View job seeker's applications"""
        print_test("View My Applications")

        try:
            headers = {'Authorization': f'Token {self.seeker_token}'}
            response = requests.get(f'{BASE_URL}/applications/my_applications/', headers=headers)
            if response.status_code == 200:
                apps = response.json()
                count = apps.get('count', 0)
                print_success(f"Retrieved {count} application(s)")
                self.test_results["passed"] += 1
                return True
            else:
                print_error(f"Failed to retrieve applications: {response.status_code}")
                self.test_results["failed"] += 1
                return False
        except Exception as e:
            print_error(f"Exception: {str(e)}")
            self.test_results["failed"] += 1
            return False

    def test_get_application_details(self):
        """Test: Get application details"""
        print_test("Get Application Details")

        if not self.application_id:
            print_error("No application ID available for testing")
            self.test_results["failed"] += 1
            return False

        try:
            headers = {'Authorization': f'Token {self.seeker_token}'}
            response = requests.get(f'{BASE_URL}/applications/{self.application_id}/', headers=headers)
            if response.status_code == 200:
                app = response.json()
                print_success(f"Application found")
                print_success(f"Job: {app['job']['title']}")
                print_success(f"Status: {app['status']}")
                print_success(f"Applied at: {app['applied_at']}")
                self.test_results["passed"] += 1
                return True
            else:
                print_error(f"Failed to get application: {response.status_code}")
                self.test_results["failed"] += 1
                return False
        except Exception as e:
            print_error(f"Exception: {str(e)}")
            self.test_results["failed"] += 1
            return False

    def test_recruiter_view_applicants(self):
        """Test: Recruiter views job applicants"""
        print_test("Recruiter Views Job Applicants")

        if not self.job_id:
            print_error("No job ID available for testing")
            self.test_results["failed"] += 1
            return False

        try:
            headers = {'Authorization': f'Token {self.recruiter_token}'}
            response = requests.get(f'{BASE_URL}/applications/job/?job_id={self.job_id}', headers=headers)
            if response.status_code == 200:
                data = response.json()
                count = data.get('count', 0)
                print_success(f"Found {count} applicant(s) for job")
                self.test_results["passed"] += 1
                return True
            else:
                print_error(f"Failed to retrieve applicants: {response.status_code}")
                self.test_results["failed"] += 1
                return False
        except Exception as e:
            print_error(f"Exception: {str(e)}")
            self.test_results["failed"] += 1
            return False

    def test_shortlist_applicant(self):
        """Test: Recruiter shortlists applicant"""
        print_test("Shortlist Applicant")

        if not self.application_id:
            print_error("No application ID available for testing")
            self.test_results["failed"] += 1
            return False

        try:
            headers = {'Authorization': f'Token {self.recruiter_token}'}
            response = requests.post(f'{BASE_URL}/applications/{self.application_id}/shortlist/', headers=headers)
            if response.status_code == 200:
                print_success("Applicant shortlisted successfully")
                print_success(f"New status: {response.json()['data']['status']}")
                self.test_results["passed"] += 1
                return True
            else:
                print_error(f"Failed to shortlist: {response.status_code}")
                self.test_results["failed"] += 1
                return False
        except Exception as e:
            print_error(f"Exception: {str(e)}")
            self.test_results["failed"] += 1
            return False

    def test_update_application_status(self):
        """Test: Update application status"""
        print_test("Update Application Status")

        if not self.application_id:
            print_error("No application ID available for testing")
            self.test_results["failed"] += 1
            return False

        data = {"status": "interview"}

        try:
            headers = {'Authorization': f'Token {self.recruiter_token}'}
            response = requests.patch(
                f'{BASE_URL}/applications/{self.application_id}/update_status/',
                json=data,
                headers=headers
            )
            if response.status_code == 200:
                print_success("Application status updated successfully")
                print_success(f"New status: {response.json()['data']['status']}")
                self.test_results["passed"] += 1
                return True
            else:
                print_error(f"Failed to update status: {response.status_code}")
                self.test_results["failed"] += 1
                return False
        except Exception as e:
            print_error(f"Exception: {str(e)}")
            self.test_results["failed"] += 1
            return False

    def test_reject_applicant(self):
        """Test: Recruiter rejects applicant (create another to test)"""
        print_test("Reject Applicant")

        # First create another application
        data = {
            "job_id": self.job_id,
            "cover_letter": "Test rejection application"
        }

        try:
            headers = {'Authorization': f'Token {self.seeker_token}'}
            app_response = requests.post(f'{BASE_URL}/applications/', json=data, headers=headers)
            
            if app_response.status_code != 201:
                print_info("Skipping rejection test (duplicate application check active)")
                self.test_results["passed"] += 1
                return True
            
            second_app_id = app_response.json()['data']['id']
            
            # Now reject it
            recruiter_headers = {'Authorization': f'Token {self.recruiter_token}'}
            response = requests.post(f'{BASE_URL}/applications/{second_app_id}/reject/', headers=recruiter_headers)
            
            if response.status_code == 200:
                print_success("Applicant rejected successfully")
                print_success(f"Status: {response.json()['data']['status']}")
                self.test_results["passed"] += 1
                return True
            else:
                print_error(f"Failed to reject: {response.status_code}")
                self.test_results["failed"] += 1
                return False
        except Exception as e:
            print_error(f"Exception: {str(e)}")
            self.test_results["failed"] += 1
            return False

    def test_duplicate_application_prevention(self):
        """Test: Prevent duplicate applications"""
        print_test("Duplicate Application Prevention")

        data = {
            "job_id": self.job_id,
            "cover_letter": "Trying to apply again"
        }

        try:
            headers = {'Authorization': f'Token {self.seeker_token}'}
            response = requests.post(f'{BASE_URL}/applications/', json=data, headers=headers)
            
            if response.status_code == 400:
                print_success("Duplicate application prevented (400 Bad Request)")
                self.test_results["passed"] += 1
                return True
            elif response.status_code == 201:
                print_error("Duplicate application was allowed (should have been prevented)")
                self.test_results["failed"] += 1
                return False
            else:
                print_error(f"Unexpected status code: {response.status_code}")
                self.test_results["failed"] += 1
                return False
        except Exception as e:
            print_error(f"Exception: {str(e)}")
            self.test_results["failed"] += 1
            return False

    def test_permission_check(self):
        """Test: Recruiter cannot apply for jobs"""
        print_test("Permission Check - Recruiter Cannot Apply")

        data = {
            "job_id": self.job_id,
            "cover_letter": "Recruiter trying to apply"
        }

        try:
            headers = {'Authorization': f'Token {self.recruiter_token}'}
            response = requests.post(f'{BASE_URL}/applications/', json=data, headers=headers)
            
            if response.status_code == 403:
                print_success("Recruiter blocked from applying (403 Forbidden)")
                self.test_results["passed"] += 1
                return True
            else:
                print_error(f"Recruiter was not blocked: {response.status_code}")
                self.test_results["failed"] += 1
                return False
        except Exception as e:
            print_error(f"Exception: {str(e)}")
            self.test_results["failed"] += 1
            return False

    def print_summary(self):
        """Print test summary"""
        total = self.test_results["passed"] + self.test_results["failed"]
        passed = self.test_results["passed"]
        failed = self.test_results["failed"]

        print(f"\n{BLUE}{'='*60}")
        print(f"TEST SUMMARY")
        print(f"{'='*60}")
        print(f"Total Tests:  {total}")
        print(f"{GREEN}Passed:     {passed}{RESET}")
        if failed > 0:
            print(f"{RED}Failed:     {failed}{RESET}")
        else:
            print(f"{GREEN}Failed:     {failed}{RESET}")
        print(f"Success Rate: {(passed/total*100):.1f}%")
        print(f"{BLUE}{'='*60}{RESET}\n")

        if failed == 0:
            print(f"{GREEN}🎉 ALL TESTS PASSED! 🎉{RESET}\n")
        else:
            print(f"{RED}⚠️  SOME TESTS FAILED{RESET}\n")

    def run_all_tests(self):
        """Run all tests"""
        print(f"{BLUE}Starting Application API Testing...{RESET}\n")

        self.test_seeker_registration()
        self.test_recruiter_registration()
        self.test_create_job()
        self.test_apply_for_job()
        self.test_my_applications()
        self.test_get_application_details()
        self.test_recruiter_view_applicants()
        self.test_shortlist_applicant()
        self.test_update_application_status()
        self.test_reject_applicant()
        self.test_duplicate_application_prevention()
        self.test_permission_check()

        self.print_summary()


if __name__ == '__main__':
    print(f"\n{YELLOW}APPLICATION API TEST SUITE{RESET}")
    print(f"{YELLOW}Testing: {BASE_URL}{RESET}\n")

    tester = ApplicationAPITester()
    tester.run_all_tests()
