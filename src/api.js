import axios from 'axios';
import { getConfig } from './config.js';

function getBaseURL() {
  const configuredUrl = getConfig('baseUrl');
  return configuredUrl || 'https://app.apacta.com/api/v1';
}

function getHeaders() {
  const headers = {
    'Content-Type': 'application/json'
  };

  const apiKey = getConfig('apiKey');
  if (apiKey) {
    headers['Authorization'] = `Bearer ${apiKey}`;
  }

  return headers;
}

async function request(endpoint, method = 'GET', data = null) {
  const baseURL = getBaseURL();
  try {
    const config = {
      method,
      url: `${baseURL}${endpoint}`,
      headers: getHeaders()
    };

    if (data) {
      config.data = data;
    }

    const response = await axios(config);
    return response.data;
  } catch (error) {
    if (error.response?.data) {
      throw new Error(`API Error: ${JSON.stringify(error.response.data)}`);
    }
    throw new Error(`Request failed: ${error.message}`);
  }
}

// ============================================================
// API Methods
// ============================================================

/**
 * Get a list of activities
 */
export async function getActivities(params = {}) {
  const endpoint = '/activities';
  return await request(endpoint, 'GET', params);
}

/**
 * Create an activity
 */
export async function postActivities(params = {}) {
  const endpoint = '/activities';
  return await request(endpoint, 'POST', params);
}

/**
 * Bulk delete activities
 */
export async function deleteActivitiesBulkdelete(params = {}) {
  const endpoint = '/activities/bulkDelete';
  return await request(endpoint, 'DELETE', params);
}

/**
 * Delete an activity
 */
export async function deleteActivities(params = {}) {
  const endpoint = '/activities/{activity_id}';
  return await request(endpoint, 'DELETE', params);
}

/**
 * Edit an activity
 */
export async function putActivities(params = {}) {
  const endpoint = '/activities/{activity_id}';
  return await request(endpoint, 'PUT', params);
}

/**
 * Get list of cities supported in Apacta
 */
export async function getCities(params = {}) {
  const endpoint = '/cities';
  return await request(endpoint, 'GET', params);
}

/**
 * Get details about one city
 */
export async function getCities(params = {}) {
  const endpoint = '/cities/{city_id}';
  return await request(endpoint, 'GET', params);
}

/**
 * Get a list of clocking records
 */
export async function getClocking_records(params = {}) {
  const endpoint = '/clocking_records';
  return await request(endpoint, 'GET', params);
}

/**
 * Create clocking record for authenticated user
 */
export async function postClocking_records(params = {}) {
  const endpoint = '/clocking_records';
  return await request(endpoint, 'POST', params);
}

/**
 * Checkout active clocking record for authenticated user
 */
export async function postClocking_recordsCheckout(params = {}) {
  const endpoint = '/clocking_records/checkout';
  return await request(endpoint, 'POST', params);
}

