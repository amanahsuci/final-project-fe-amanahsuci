'use client'

import { useEffect, useState } from 'react';
import { api } from '@/lib/api';

interface TestResult {
    status: string;
    data?: any;
    count?: string | number;
    error?: string;
}

interface TestResults {
    [key: string]: TestResult;
}

export default function TestAPI() {
    const [results, setResults] = useState<TestResults>({});
    const [loading, setLoading] = useState<string>('');

    const testEndpoint = async (endpoint: string, name: string) => {
        try {
            setLoading(`Testing ${name}...`);
            const response = await api.get(`/${endpoint}`);
            
            setResults((prev: TestResults) => ({
                ...prev,
                [name]: {
                status: '✅ Success',
                data: response.data,
                count: Array.isArray(response.data) ? response.data.length : 'N/A'
                }
            }));
            } catch (error: any) {
                setResults((prev: TestResults) => ({
                    ...prev,
                    [name]: {
                    status: '❌ Failed',
                    error: error.response?.data?.message || error.message
                    }
            }));
        }
    };

    const testAllEndpoints = async () => {
        setResults({});
        setLoading('Starting tests...');
        
        const endpoints = [
        { path: 'users', name: 'Users' },
        { path: 'movies', name: 'Movies' },
        { path: 'cinemas', name: 'Cinemas' },
        { path: 'theaters', name: 'Theaters' },
        { path: 'showtimes', name: 'Showtimes' },
        { path: 'bookings', name: 'Bookings' },
        { path: 'payments', name: 'Payments' },
        ];

        for (const endpoint of endpoints) {
        await testEndpoint(endpoint.path, endpoint.name);
        await new Promise(resolve => setTimeout(resolve, 500)); 
        }
        
        setLoading('');
    };

    return (
        <div style={{ padding: '20px', maxWidth: '800px' }}>
            <h1>🔗 API Connection Test</h1>
            <p><strong>Backend URL:</strong> http://localhost:4000/api</p>
            
            <button 
                onClick={testAllEndpoints}
                style={{
                padding: '10px 20px',
                backgroundColor: '#0070f3',
                color: 'white',
                border: 'none',
                borderRadius: '5px',
                cursor: 'pointer',
                marginBottom: '20px'
                }}
            >
                Test All Endpoints
            </button>

            {loading && <p><strong>Status:</strong> {loading}</p>}

            <div style={{ display: 'grid', gap: '15px' }}>
                {Object.entries(results).map(([name, result]: [string, TestResult]) => (
                <div 
                    key={name}
                    style={{
                    border: '1px solid #ddd',
                    borderRadius: '8px',
                    padding: '15px',
                    backgroundColor: result.status.includes('Success') ? '#f0f9ff' : '#fef2f2'
                    }}
                >
                    <h3>{name} {result.status}</h3>
                    
                    {result.count && (
                    <p><strong>Records found:</strong> {result.count}</p>
                    )}
                    
                    {result.data && (
                    <details>
                        <summary style={{ cursor: 'pointer', marginTop: '10px' }}>
                        Show Data (click to expand)
                        </summary>
                        <pre style={{
                        backgroundColor: '#f5f5f5',
                        padding: '10px',
                        borderRadius: '4px',
                        overflow: 'auto',
                        fontSize: '12px',
                        marginTop: '10px'
                        }}>
                        {JSON.stringify(result.data, null, 2)}
                        </pre>
                    </details>
                    )}
                    
                    {result.error && (
                    <p style={{ color: 'red' }}>
                        <strong>Error:</strong> {result.error}
                    </p>
                    )}
                </div>
                ))}
            </div>
        </div>
    );
}   