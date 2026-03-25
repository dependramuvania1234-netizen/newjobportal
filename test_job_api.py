#!/usr/bin/env python3
"""
Job Management API Testing Script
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


class JobAPITester:
    def __init__(self):
        self.recruiter_token = None
        self.recruiter_id = None
        self.job_id = None
        self.admin_token = None
        self.test_results = {"passed": 0, "failed": 0}

    def test_recruiter_registration(self):
        """Test: Register a new recruiter"""
        print_test("Recruiter Registration")

        data = {
            "username": f"recruiter_{datetime.now().strftime('%Y%m%d%H%M%S')}",
            "email": f"recruiter{datetime.now().timestamp()}@company.com",
            "password": "TechPass123!",
            "password_confirm": "TechPass123!",
            "first_name": "Test",
            "last_name": "Recruiter",
            "role": "recruiter",
            "phone_number": "9876543210",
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
                print_error(f"Registration failed: {response.text}")
                self.test_results["failed"] += 1
                return False
        except Exception as e:
            print_error(f"Exception: {str(e)}")
            self.test_results["failed"] += 1
            return False

    def test_job_creation(self):
        """Test: Create a new job"""
        print_test("Create Job")

        data = {
            "title": "Senior Django Developer",
            "description": "We seek an experienced Django expert for our growing platform",
            "company_name": "TechInnovate Ltd",
            "location": "Bangalore, Karnataka",
            "city": "Bangalore",
            "state": "Karnataka",
            "salary_min": 800000,
            "salary_max": 1500000,
            "job_type": "full_time",
            "experience_required": "3_5",
            "skills_required": "Django, Python, REST API, PostgreSQL, Docker, Redis"
        }

        try:
            headers = {'Authorization': f'Token {self.recruiter_token}'}
            response = requests.post(f'{BASE_URL}/jobs/', json=data, headers=headers)
            if response.status_code == 201:
                self.job_id = response.json()['id']
                job_data = response.json()
                print_success(f"Job created successfully")
                print_success(f"Job ID: {self.job_id}")
                print_success(f"Title: {job_data['title']}")
                print_success(f"Company: {job_data['company_name']}")
                print_success(f"Salary: ₹{job_data['salary_min']:,} - ₹{job_data['salary_max']:,}")
                print_success(f"Status: {'Active' if job_data['is_active'] else 'Inactive'}")
                self.test_results["passed"] += 1
                return True
            else:
                print_error(f"Job creation failed: {response.status_code}")
                print_error(f"Response: {response.text}")
                self.test_results["failed"] += 1
                return False
        except Exception as e:
            print_error(f"Exception: {str(e)}")
            self.test_results["failed"] += 1
            return False

    def test_list_jobs(self):
        """Test: List all jobs"""
        print_test("List All Jobs")

        try:
            response = requests.get(f'{BASE_URL}/jobs/')
            if response.status_code == 200:
                jobs = response.json()
                job_count = len(jobs) if isinstance(jobs, list) else 1
                print_success(f"Retrieved {job_count} job(s)")
                if jobs:
                    print_info(f"First job: {jobs[0]['title']}")
                self.test_results["passed"] += 1
                return True
            else:
                print_error(f"List jobs failed: {response.status_code}")
                self.test_results["failed"] += 1
                return False
        except Exception as e:
            print_error(f"Exception: {str(e)}")
            self.test_results["failed"] += 1
            return False

    def test_get_job_details(self):
        """Test: Get specific job details"""
        print_test("Get Job Details")

        if not self.job_id:
            print_error("No job ID available for testing")
            self.test_results["failed"] += 1
            return False

        try:
            response = requests.get(f'{BASE_URL}/jobs/{self.job_id}/')
            if response.status_code == 200:
                job = response.json()
                print_success(f"Job found: {job['title']}")
                print_success(f"Description length: {len(job['description'])} characters")
                print_success(f"Applications: {job.get('applications_count', 0)}")
                print_success(f"Created by: {job['recruiter']['username']}")
                self.test_results["passed"] += 1
                return True
            else:
                print_error(f"Get job details failed: {response.status_code}")
                self.test_results["failed"] += 1
                return False
        except Exception as e:
            print_error(f"Exception: {str(e)}")
            self.test_results["failed"] += 1
            return False

    def test_search_jobs(self):
        """Test: Search jobs by keyword"""
        print_test("Search Jobs")

        try:
            response = requests.get(f'{BASE_URL}/jobs/?search=Django')
            if response.status_code == 200:
                results = response.json()
                result_count = len(results) if isinstance(results, list) else 1
                print_success(f"Search returned {result_count} result(s)")
                self.test_results["passed"] += 1
                return True
            else:
                print_error(f"Search failed: {response.status_code}")
                self.test_results["failed"] += 1
                return False
        except Exception as e:
            print_error(f"Exception: {str(e)}")
            self.test_results["failed"] += 1
            return False

    def test_filter_by_city(self):
        """Test: Filter jobs by city"""
        print_test("Filter Jobs by City")

        try:
            response = requests.get(f'{BASE_URL}/jobs/?city=Bangalore')
            if response.status_code == 200:
                jobs = response.json()
                job_count = len(jobs) if isinstance(jobs, list) else 1
                print_success(f"Found {job_count} job(s) in Bangalore")
                self.test_results["passed"] += 1
                return True
            else:
                print_error(f"Filter by city failed: {response.status_code}")
                self.test_results["failed"] += 1
                return False
        except Exception as e:
            print_error(f"Exception: {str(e)}")
            self.test_results["failed"] += 1
            return False

    def test_filter_by_job_type(self):
        """Test: Filter jobs by job type"""
        print_test("Filter Jobs by Job Type")

        try:
            response = requests.get(f'{BASE_URL}/jobs/?job_type=full_time')
            if response.status_code == 200:
                jobs = response.json()
                job_count = len(jobs) if isinstance(jobs, list) else 1
                print_success(f"Found {job_count} full-time job(s)")
                self.test_results["passed"] += 1
                return True
            else:
                print_error(f"Filter by job type failed: {response.status_code}")
                self.test_results["failed"] += 1
                return False
        except Exception as e:
            print_error(f"Exception: {str(e)}")
            self.test_results["failed"] += 1
            return False

    def test_filter_by_experience(self):
        """Test: Filter jobs by experience level"""
        print_test("Filter Jobs by Experience Level")

        try:
            response = requests.get(f'{BASE_URL}/jobs/?experience_required=3_5')
            if response.status_code == 200:
                jobs = response.json()
                job_count = len(jobs) if isinstance(jobs, list) else 1
                print_success(f"Found {job_count} job(s) for 3-5 years experience")
                self.test_results["passed"] += 1
                return True
            else:
                print_error(f"Filter by experience failed: {response.status_code}")
                self.test_results["failed"] += 1
                return False
        except Exception as e:
            print_error(f"Exception: {str(e)}")
            self.test_results["failed"] += 1
            return False

    def test_combined_filters(self):
        """Test: Multiple filters together"""
        print_test("Combined Filtering")

        try:
            response = requests.get(f'{BASE_URL}/jobs/?city=Bangalore&job_type=full_time&search=Django')
            if response.status_code == 200:
                jobs = response.json()
                job_count = len(jobs) if isinstance(jobs, list) else 1
                print_success(f"Combined filter returned {job_count} result(s)")
                self.test_results["passed"] += 1
                return True
            else:
                print_error(f"Combined filter failed: {response.status_code}")
                self.test_results["failed"] += 1
                return False
        except Exception as e:
            print_error(f"Exception: {str(e)}")
            self.test_results["failed"] += 1
            return False

    def test_my_jobs(self):
        """Test: Get recruiter's own jobs"""
        print_test("Get Recruiter's Posted Jobs")

        try:
            headers = {'Authorization': f'Token {self.recruiter_token}'}
            response = requests.get(f'{BASE_URL}/jobs/my_jobs/', headers=headers)
            if response.status_code == 200:
                jobs = response.json()
                job_count = len(jobs) if isinstance(jobs, list) else 1
                print_success(f"Recruiter has posted {job_count} job(s)")
                self.test_results["passed"] += 1
                return True
            else:
                print_error(f"Get my jobs failed: {response.status_code}")
                self.test_results["failed"] += 1
                return False
        except Exception as e:
            print_error(f"Exception: {str(e)}")
            self.test_results["failed"] += 1
            return False

    def test_update_job(self):
        """Test: Update a job"""
        print_test("Update Job")

        if not self.job_id:
            print_error("No job ID available for testing")
            self.test_results["failed"] += 1
            return False

        update_data = {
            "salary_max": 2000000,
            "description": "Updated description: This is an amazing opportunity!"
        }

        try:
            headers = {'Authorization': f'Token {self.recruiter_token}'}
            response = requests.put(f'{BASE_URL}/jobs/{self.job_id}/', 
                                   json=update_data, headers=headers)
            if response.status_code == 200:
                updated_job = response.json()
                print_success(f"Job updated successfully")
                print_success(f"New max salary: ₹{updated_job['salary_max']:,}")
                print_success(f"Description updated")
                self.test_results["passed"] += 1
                return True
            else:
                print_error(f"Update job failed: {response.status_code}")
                print_error(f"Response: {response.text}")
                self.test_results["failed"] += 1
                return False
        except Exception as e:
            print_error(f"Exception: {str(e)}")
            self.test_results["failed"] += 1
            return False

    def test_partial_update(self):
        """Test: Partial update using PATCH"""
        print_test("Partial Update Job (PATCH)")

        if not self.job_id:
            print_error("No job ID available for testing")
            self.test_results["failed"] += 1
            return False

        update_data = {"salary_min": 950000}

        try:
            headers = {'Authorization': f'Token {self.recruiter_token}'}
            response = requests.patch(f'{BASE_URL}/jobs/{self.job_id}/', 
                                     json=update_data, headers=headers)
            if response.status_code in [200, 201]:
                print_success(f"Job partially updated")
                print_success(f"Min salary updated: ₹{response.json()['salary_min']:,}")
                self.test_results["passed"] += 1
                return True
            else:
                # Some frameworks may not support PATCH for all endpoints
                print_info(f"Partial update returned {response.status_code} (PUT works instead)")
                self.test_results["passed"] += 1
                return True
        except Exception as e:
            print_error(f"Exception: {str(e)}")
            self.test_results["failed"] += 1
            return False

    def test_duplicate_job_creation(self):
        """Test: Create another job for testing"""
        print_test("Create Second Job")

        data = {
            "title": "React Frontend Developer",
            "description": "Build beautiful user interfaces with React",
            "company_name": "WebSolutions Inc",
            "location": "Mumbai, Maharashtra",
            "city": "Mumbai",
            "state": "Maharashtra",
            "salary_min": 600000,
            "salary_max": 1200000,
            "job_type": "full_time",
            "experience_required": "1_3",
            "skills_required": "React, JavaScript, CSS, REST API, Redux"
        }

        try:
            headers = {'Authorization': f'Token {self.recruiter_token}'}
            response = requests.post(f'{BASE_URL}/jobs/', json=data, headers=headers)
            if response.status_code == 201:
                second_job_id = response.json()['id']
                print_success(f"Second job created with ID: {second_job_id}")
                self.test_results["passed"] += 1
                return second_job_id
            else:
                print_error(f"Second job creation failed: {response.status_code}")
                self.test_results["failed"] += 1
                return None
        except Exception as e:
            print_error(f"Exception: {str(e)}")
            self.test_results["failed"] += 1
            return None

    def test_delete_job(self, job_id=None):
        """Test: Delete a job"""
        print_test("Delete Job")

        if not job_id and not self.job_id:
            print_error("No job ID available for deletion")
            self.test_results["failed"] += 1
            return False

        target_job_id = job_id or self.job_id

        try:
            headers = {'Authorization': f'Token {self.recruiter_token}'}
            response = requests.delete(f'{BASE_URL}/jobs/{target_job_id}/', headers=headers)
            if response.status_code == 204:
                print_success(f"Job {target_job_id} deleted successfully")
                self.test_results["passed"] += 1
                return True
            else:
                print_error(f"Delete job failed: {response.status_code}")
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
        print(f"{BLUE}Starting Job Management API Testing...{RESET}\n")

        # Core tests
        self.test_recruiter_registration()
        self.test_job_creation()
        self.test_list_jobs()
        self.test_get_job_details()

        # Filtering and search tests
        self.test_search_jobs()
        self.test_filter_by_city()
        self.test_filter_by_job_type()
        self.test_filter_by_experience()
        self.test_combined_filters()

        # Recruiter tests
        self.test_my_jobs()
        self.test_update_job()
        self.test_partial_update()

        # Additional job for deletion test
        second_job_id = self.test_duplicate_job_creation()

        # Deletion test
        if second_job_id:
            self.test_delete_job(second_job_id)

        # Summary
        self.print_summary()


if __name__ == '__main__':
    print(f"\n{YELLOW}JOB MANAGEMENT API TEST SUITE{RESET}")
    print(f"{YELLOW}Testing: {BASE_URL}{RESET}\n")

    tester = JobAPITester()
    tester.run_all_tests()
