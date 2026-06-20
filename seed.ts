import { PrismaClient, Role, Severity, IncidentStatus, RecoveryStatus } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Starting to seed the database...');

  // 1. Create users
  console.log('Creating users...');
  const [superAdmin, sreEngineer, developer, viewer] = await Promise.all([
    prisma.user.create({
      data: {
        email: 'admin@deltagrid.io',
        password: 'admin123',
        name: 'Super Admin',
        role: Role.SUPER_ADMIN,
      },
    }),
    prisma.user.create({
      data: {
        email: 'sre@deltagrid.io',
        password: 'sre123',
        name: 'SRE Engineer',
        role: Role.SRE_ENGINEER,
      },
    }),
    prisma.user.create({
      data: {
        email: 'dev@deltagrid.io',
        password: 'dev123',
        name: 'Developer',
        role: Role.DEVELOPER,
      },
    }),
    prisma.user.create({
      data: {
        email: 'viewer@deltagrid.io',
        password: 'viewer123',
        name: 'Viewer',
        role: Role.VIEWER,
      },
    }),
  ]);
  console.log('✅ Users created');

  // 2. Create services
  console.log('Creating services...');
  const services = await Promise.all([
    prisma.service.create({
      data: {
        name: 'API Gateway',
        description: 'Main entry point for all client requests',
        status: 'healthy',
        uptime: 99.98,
        cpuUsage: 45,
        memoryUsage: 60,
      },
    }),
    prisma.service.create({
      data: {
        name: 'Auth Service',
        description: 'Handles user authentication and authorization',
        status: 'healthy',
        uptime: 99.95,
        cpuUsage: 30,
        memoryUsage: 45,
      },
    }),
    prisma.service.create({
      data: {
        name: 'Payment Service',
        description: 'Processes payments and transactions',
        status: 'warning',
        uptime: 98.5,
        cpuUsage: 85,
        memoryUsage: 90,
      },
    }),
    prisma.service.create({
      data: {
        name: 'Notification Service',
        description: 'Sends email, SMS, and push notifications',
        status: 'healthy',
        uptime: 99.9,
        cpuUsage: 35,
        memoryUsage: 50,
      },
    }),
    prisma.service.create({
      data: {
        name: 'Analytics Service',
        description: 'Collects and processes analytics data',
        status: 'healthy',
        uptime: 99.98,
        cpuUsage: 55,
        memoryUsage: 65,
      },
    }),
  ]);
  console.log('✅ Services created');

  // 3. Create metrics
  console.log('Creating metrics...');
  const now = new Date();
  const metrics = [];
  for (let i = 0; i < 24; i++) {
    const timestamp = new Date(now.getTime() - i * 60 * 60 * 1000);
    for (const service of services) {
      metrics.push({
        serviceId: service.id,
        cpu: Math.random() * 80 + 20,
        memory: Math.random() * 70 + 30,
        disk: Math.random() * 50 + 40,
        network: Math.random() * 100,
        timestamp,
      });
    }
  }
  await prisma.metric.createMany({ data: metrics });
  console.log('✅ Metrics created');

  // 4. Create incidents
  console.log('Creating incidents...');
  const [incident1, incident2, incident3, incident4] = await Promise.all([
    prisma.incident.create({
      data: {
        title: 'Payment Service High CPU Usage',
        description: 'CPU usage has been above 80% for the last 10 minutes',
        severity: Severity.WARNING,
        status: IncidentStatus.INVESTIGATING,
        serviceId: services[2].id,
      },
    }),
    prisma.incident.create({
      data: {
        title: 'Database Connection Pool Exhausted',
        description: 'Max connections reached, some requests failing',
        severity: Severity.CRITICAL,
        status: IncidentStatus.RESOLVED,
        serviceId: services[0].id,
      },
    }),
    prisma.incident.create({
      data: {
        title: 'API Gateway Latency Spike',
        description: 'Average response time increased by 300%',
        severity: Severity.WARNING,
        status: IncidentStatus.RESOLVED,
        serviceId: services[0].id,
      },
    }),
    prisma.incident.create({
      data: {
        title: 'Disk Usage Warning',
        description: 'Disk space usage approaching 80%',
        severity: Severity.INFO,
        status: IncidentStatus.RESOLVED,
        serviceId: services[4].id,
      },
    }),
  ]);
  console.log('✅ Incidents created');

  // 5. Create alerts
  console.log('Creating alerts...');
  await Promise.all([
    prisma.alert.create({
      data: {
        title: 'High CPU Usage Detected',
        description: 'Payment Service CPU at 85%',
        severity: Severity.WARNING,
        serviceId: services[2].id,
      },
    }),
    prisma.alert.create({
      data: {
        title: 'Memory Usage Critical',
        description: 'Payment Service memory at 90%',
        severity: Severity.CRITICAL,
        serviceId: services[2].id,
      },
    }),
    prisma.alert.create({
      data: {
        title: 'Service Health Check Failed',
        description: 'Payment Service health check returned warning',
        severity: Severity.WARNING,
        serviceId: services[2].id,
      },
    }),
  ]);
  console.log('✅ Alerts created');

  // 6. Create recovery actions
  console.log('Creating recovery actions...');
  await Promise.all([
    prisma.recoveryAction.create({
      data: {
        action: 'Restarted Payment Service',
        serviceId: services[2].id,
        status: RecoveryStatus.SUCCESS,
      },
    }),
    prisma.recoveryAction.create({
      data: {
        action: 'Scaled up API Gateway replicas from 2 to 4',
        serviceId: services[0].id,
        status: RecoveryStatus.SUCCESS,
      },
    }),
    prisma.recoveryAction.create({
      data: {
        action: 'Cleared cache in Analytics Service',
        serviceId: services[4].id,
        status: RecoveryStatus.SUCCESS,
      },
    }),
  ]);
  console.log('✅ Recovery actions created');

  // 7. Create audit logs
  console.log('Creating audit logs...');
  await Promise.all([
    prisma.auditLog.create({
      data: {
        userId: sreEngineer.id,
        action: 'Restarted Payment Service',
        details: 'Manual restart initiated due to high CPU usage',
      },
    }),
    prisma.auditLog.create({
      data: {
        userId: superAdmin.id,
        action: 'Scaled up API Gateway',
        details: 'Increased replica count from 2 to 4',
      },
    }),
  ]);
  console.log('✅ Audit logs created');

  console.log('🎉 Database seeded successfully!');
}

main()
  .catch((e) => {
    console.error('❌ Error seeding database:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
