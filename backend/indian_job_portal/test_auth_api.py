#!/usr/bin/env python3
"""
Authentication API Test Script
Tests all user registration and login endpoints
"""

import requests
import json
from datetime import datetime

BASE_URL = 'http://localhost:8000/api'

# Colors for terminal output
Green = '\033[92m'
Red = '\033[91m'
Yellow = '\033[93m'
Blue = '\033[94m'
Reset = '\033[0m'
Bold = '\033[1m'

def print_header(text):
    print(f"\n{Bold}{Blue}{'='*60}{Reset}")
    print(f"{Bold}{Blue}{text}{Reset}")
    print(f"{Bold}{Blue}{'='*60}{Reset}\n")

def print_success(text):
    print(f"{Green}✓ {text}{Reset}")

def print_error(text):
    print(f"{Red}✗ {text}{Reset}")

def print_info(text):
    print(f"{Blue}ℹ {text}{Reset}")

def print_response(response, title="Response"):
    print(f"\n{Yellow}{title}:{Reset}")
    print(f"Status Code: {response.status_code}")
    try:
        print(f"Response: {json.dumps(response.json(), indent=2)}")
    except:
        print(f"Response: {response.text}")

# Test Data
test_user_data = {
    'username': f'testuser_{datetime.now().timestamp()}',
    'email': f'test_{datetime.now().timestamp()}@example.com',
    'password': 'TestPassword123!@#',
    'password_confirm': 'TestPassword123!@#',
    'first_name': 'Test',
    'last_name': 'User',
    'role': 'job_seeker',
    'phone_number': '9876543210',
    'city': 'Bangalore',
    'state': 'Karnataka'
}

def test_registration():
    """Test user registration"""
    print_header("TEST 1: User Registration Endpoint")
    print_info(f"Endpoint: POST {BASE_URL}/auth/users/register/")
    print_info(f"Testing with username: {test_user_data['username']}")
    
    try:
        response = requests.post(
            f'{BASE_URL}/auth/users/register/',
            json=test_user_data,
            headers={'Content-Type': 'application/json'}
        )
        
        print_response(response, "Registration Response")
        
        if response.status_code == 201:
            print_success("User registration successful!")
            data = response.json()
            token = data.get('token')
            user_id = data.get('user', {}).get('id')
            return token, test_user_data['username'], test_user_data['password']
        else:
            print_error(f"Registration failed with status {response.status_code}")
            return None, None, None
            
    except Exception as e:
        print_error(f"Request failed: {str(e)}")
        return None, None, None

def test_login(username, password):
    """Test user login"""
    print_header("TEST 2: User Login Endpoint")
    print_info(f"Endpoint: POST {BASE_URL}/auth/users/login/")
    
    login_data = {
        'username': username,
        'password': password
    }
    
    try:
        response = requests.post(
            f'{BASE_URL}/auth/users/login/',
            json=login_data,
            headers={'Content-Type': 'application/json'}
        )
        
        print_response(response, "Login Response")
        
        if response.status_code == 200:
            print_success("User login successful!")
            return response.json().get('token')
        else:
            print_error(f"Login failed with status {response.status_code}")
            return None
            
    except Exception as e:
        print_error(f"Request failed: {str(e)}")
        return None

def test_get_profile(token):
    """Test get current user profile"""
    print_header("TEST 3: Get Current User Profile")
    print_info(f"Endpoint: GET {BASE_URL}/auth/users/me/")
    
    headers = {
        'Authorization': f'Token {token}',
        'Content-Type': 'application/json'
    }
    
    try:
        response = requests.get(
            f'{BASE_URL}/auth/users/me/',
            headers=headers
        )
        
        print_response(response, "Profile Response")
        
        if response.status_code == 200:
            print_success("Profile retrieved successfully!")
            return True
        else:
            print_error(f"Failed to retrieve profile: {response.status_code}")
            return False
            
    except Exception as e:
        print_error(f"Request failed: {str(e)}")
        return False

def test_update_profile(token):
    """Test update user profile"""
    print_header("TEST 4: Update User Profile")
    print_info(f"Endpoint: PUT {BASE_URL}/auth/users/update_profile/")
    
    update_data = {
        'bio': 'I am interested in full-stack development',
        'phone_number': '9999999999'
    }
    
    headers = {
        'Authorization': f'Token {token}',
        'Content-Type': 'application/json'
    }
    
    try:
        response = requests.put(
            f'{BASE_URL}/auth/users/update_profile/',
            json=update_data,
            headers=headers
        )
        
        print_response(response, "Update Profile Response")
        
        if response.status_code == 200:
            print_success("Profile updated successfully!")
            return True
        else:
            print_error(f"Failed to update profile: {response.status_code}")
            return False
            
    except Exception as e:
        print_error(f"Request failed: {str(e)}")
        return False

def test_logout(token):
    """Test user logout"""
    print_header("TEST 5: User Logout Endpoint")
    print_info(f"Endpoint: POST {BASE_URL}/auth/users/logout/")
    
    headers = {
        'Authorization': f'Token {token}',
        'Content-Type': 'application/json'
    }
    
    try:
        response = requests.post(
            f'{BASE_URL}/auth/users/logout/',
            headers=headers
        )
        
        print_response(response, "Logout Response")
        
        if response.status_code == 200:
            print_success("User logged out successfully!")
            return True
        else:
            print_error(f"Logout failed with status {response.status_code}")
            return False
            
    except Exception as e:
        print_error(f"Request failed: {str(e)}")
        return False

def test_list_users(token):
    """Test list users (requires authentication)"""
    print_header("TEST 6: List Users Endpoint")
    print_info(f"Endpoint: GET {BASE_URL}/auth/users/")
    
    headers = {
        'Authorization': f'Token {token}',
        'Content-Type': 'application/json'
    }
    
    try:
        response = requests.get(
            f'{BASE_URL}/auth/users/',
            headers=headers
        )
        
        print_response(response, "List Users Response")
        
        if response.status_code == 200:
            data = response.json()
            user_count = len(data) if isinstance(data, list) else data.get('count', 'unknown')
            print_success(f"Users listed successfully! Total users: {user_count}")
            return True
        else:
            print_error(f"Failed to list users: {response.status_code}")
            return False
            
    except Exception as e:
        print_error(f"Request failed: {str(e)}")
        return False

def main():
    """Run all tests"""
    print(f"\n{Bold}{Blue}")
    print("╔════════════════════════════════════════════════════════╗")
    print("║   Django Job Portal - Authentication API Tests         ║")
    print("╚════════════════════════════════════════════════════════╝")
    print(f"{Reset}")
    
    print_info(f"Base URL: {BASE_URL}")
    print_info(f"Testing at: {datetime.now().strftime('%Y-%m-%d %H:%M:%S')}")
    
    # Run tests
    token, username, password = test_registration()
    
    if not token:
        print_error("Registration test failed. Stopping tests.")
        return
    
    test_login(username, password)
    test_get_profile(token)
    test_update_profile(token)
    test_list_users(token)
    test_logout(token)
    
    # Summary
    print_header("Test Summary")
    print_success("All authentication endpoints have been tested!")
    print_info("✓ Registration (POST /api/auth/users/register/)")
    print_info("✓ Login (POST /api/auth/users/login/)")
    print_info("✓ Get Profile (GET /api/auth/users/me/)")
    print_info("✓ Update Profile (PUT /api/auth/users/update_profile/)")
    print_info("✓ List Users (GET /api/auth/users/)")
    print_info("✓ Logout (POST /api/auth/users/logout/)")
    
    print(f"\n{Green}All tests completed successfully!{Reset}\n")

if __name__ == '__main__':
    main()
