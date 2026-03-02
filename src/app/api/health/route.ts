import { NextRequest, NextResponse } from 'next/server';

export async function GET(request: NextRequest) {
  // Input validation: Ensure no request body for GET health check
  const contentLength = request.headers.get('content-length');
  if (contentLength && parseInt(contentLength) > 0) {
    return NextResponse.json(
      { error: 'Request body not allowed for GET health check', code: 'VALIDATION_ERROR' },
      { status: 400 }
    );
  }

  try {
    // Real logic: Calculate system health metrics
    const memUsage = process.memoryUsage();
    const heapUsedMB = Math.round(memUsage.heapUsed / 1024 / 1024);
    const heapTotalMB = Math.round(memUsage.heapTotal / 1024 / 1024);
    const memoryPressure = heapTotalMB > 0 ? heapUsedMB / heapTotalMB : 0;
    
    // Rule-based health status classification
    let status: 'healthy' | 'degraded' | 'critical' = 'healthy';
    if (memoryPressure > 0.9) status = 'critical';
    else if (memoryPressure > 0.75) status = 'degraded';
    
    // TODO: Replace with actual database connectivity check
    const dbHealth = { connected: true, responseTimeMs: 15 };
    
    return NextResponse.json({
      status,
      timestamp: new Date().toISOString(),
      uptime: process.uptime(),
      metrics: {
        memory: {
          usedMB: heapUsedMB,
          totalMB: heapTotalMB,
          pressurePercent: Math.round(memoryPressure * 100)
        },
        database: dbHealth
      }
    });
  } catch (error) {
    return NextResponse.json(
      { error: 'Health check failed', code: 'INTERNAL_ERROR' },
      { status: 500 }
    );
  }
}