# Deployment Guide

Complete guide for deploying the Employee Task Tracker to production.

## Pre-Deployment Checklist

Before deploying to production, ensure:

- [ ] All features tested and working
- [ ] Environment variables configured
- [ ] Database backups enabled
- [ ] SSL/HTTPS configured
- [ ] Strong JWT secret set
- [ ] Strong database passwords
- [ ] CORS configured for production domain
- [ ] Error logging configured
- [ ] Monitoring set up
- [ ] Documentation updated

---

## Deployment Options

### Option 1: Docker Deployment (Recommended)

Deploy the entire stack using Docker Compose on any cloud provider.

#### Providers Supporting Docker:
- AWS (ECS, EC2)
- Google Cloud (Cloud Run, GCE)
- Azure (Container Instances, AKS)
- DigitalOcean (App Platform, Droplets)
- Railway
- Render

#### Steps:

1. **Prepare Production Environment Files**

```bash
# Backend .env
DATABASE_URL="postgresql://user:password@db:5432/tasktracker"
JWT_SECRET="use-a-strong-random-secret-here-min-32-chars"
PORT=3000
NODE_ENV=production

# Frontend .env
VITE_API_URL=https://your-api-domain.com
```

2. **Update docker-compose.yml for Production**

```yaml
version: '3.8'

services:
  db:
    image: postgres:15-alpine
    restart: always
    environment:
      POSTGRES_USER: ${DB_USER}
      POSTGRES_PASSWORD: ${DB_PASSWORD}
      POSTGRES_DB: tasktracker
    volumes:
      - postgres_data:/var/lib/postgresql/data
    healthcheck:
      test: ["CMD-SHELL", "pg_isready -U ${DB_USER}"]
      interval: 10s
      timeout: 5s
      retries: 5

  backend:
    build:
      context: ./backend
      dockerfile: Dockerfile.prod
    restart: always
    ports:
      - "3000:3000"
    environment:
      DATABASE_URL: postgresql://${DB_USER}:${DB_PASSWORD}@db:5432/tasktracker
      JWT_SECRET: ${JWT_SECRET}
      NODE_ENV: production
    depends_on:
      db:
        condition: service_healthy

  frontend:
    build:
      context: ./frontend
      dockerfile: Dockerfile.prod
    restart: always
    ports:
      - "80:80"
    depends_on:
      - backend

volumes:
  postgres_data:
```

3. **Create Production Dockerfiles**

**Backend Dockerfile.prod:**
```dockerfile
FROM node:18-alpine AS builder
WORKDIR /app
COPY package*.json ./
COPY prisma ./prisma/
RUN npm ci --only=production
RUN npx prisma generate
COPY . .

FROM node:18-alpine
WORKDIR /app
COPY --from=builder /app .
EXPOSE 3000
CMD ["node", "src/server.js"]
```

**Frontend Dockerfile.prod:**
```dockerfile
FROM node:18-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM nginx:alpine
COPY --from=builder /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
```

4. **Deploy**

```bash
# Build and start
docker-compose -f docker-compose.prod.yml up -d --build

# Run migrations
docker-compose exec backend npx prisma migrate deploy

# Check logs
docker-compose logs -f
```

---

### Option 2: Separate Service Deployment

Deploy frontend, backend, and database separately.

#### Backend Deployment

**Recommended Platforms:**
- Heroku
- Railway
- Render
- Fly.io
- AWS Elastic Beanstalk

**Example: Railway**

1. Create new project on Railway
2. Add PostgreSQL database
3. Connect GitHub repository
4. Set environment variables:
   ```
   DATABASE_URL=<from Railway>
   JWT_SECRET=<your-secret>
   NODE_ENV=production
   ```
5. Deploy automatically on push

**Example: Heroku**

```bash
# Install Heroku CLI
heroku login

# Create app
heroku create your-app-name

# Add PostgreSQL
heroku addons:create heroku-postgresql:mini

# Set environment variables
heroku config:set JWT_SECRET=your-secret
heroku config:set NODE_ENV=production

# Deploy
git push heroku main

# Run migrations
heroku run npm run migrate
```

#### Frontend Deployment

**Recommended Platforms:**
- Vercel (Best for Vite/React)
- Netlify
- Cloudflare Pages
- AWS S3 + CloudFront
- GitHub Pages

**Example: Vercel**

1. Install Vercel CLI: `npm i -g vercel`
2. Navigate to frontend: `cd frontend`
3. Build: `npm run build`
4. Deploy: `vercel --prod`
5. Set environment variable:
   ```
   VITE_API_URL=https://your-backend-url.com
   ```

**Example: Netlify**

1. Build frontend: `npm run build`
2. Install Netlify CLI: `npm i -g netlify-cli`
3. Deploy: `netlify deploy --prod --dir=dist`
4. Set environment variables in Netlify dashboard

#### Database Deployment

**Managed PostgreSQL Providers:**
- Supabase (Free tier available)
- Neon (Serverless PostgreSQL)
- AWS RDS
- Google Cloud SQL
- Azure Database
- DigitalOcean Managed Databases

**Example: Supabase**

1. Create project on Supabase
2. Get connection string
3. Update DATABASE_URL in backend
4. Run migrations: `npm run migrate`

---

### Option 3: Cloud Platform Deployment

#### AWS Deployment

**Architecture:**
- Frontend: S3 + CloudFront
- Backend: ECS or Elastic Beanstalk
- Database: RDS PostgreSQL

**Steps:**

1. **Database (RDS)**
   - Create PostgreSQL RDS instance
   - Configure security groups
   - Note connection string

2. **Backend (ECS)**
   - Create ECR repository
   - Build and push Docker image
   - Create ECS cluster and service
   - Configure environment variables
   - Set up load balancer

3. **Frontend (S3 + CloudFront)**
   - Build frontend: `npm run build`
   - Create S3 bucket
   - Upload dist folder
   - Create CloudFront distribution
   - Configure custom domain

#### Google Cloud Deployment

**Architecture:**
- Frontend: Cloud Storage + Cloud CDN
- Backend: Cloud Run
- Database: Cloud SQL

**Steps:**

1. **Database (Cloud SQL)**
   ```bash
   gcloud sql instances create tasktracker-db \
     --database-version=POSTGRES_15 \
     --tier=db-f1-micro \
     --region=us-central1
   ```

2. **Backend (Cloud Run)**
   ```bash
   # Build and push
   gcloud builds submit --tag gcr.io/PROJECT_ID/backend
   
   # Deploy
   gcloud run deploy backend \
     --image gcr.io/PROJECT_ID/backend \
     --platform managed \
     --region us-central1 \
     --set-env-vars DATABASE_URL=...,JWT_SECRET=...
   ```

3. **Frontend (Cloud Storage)**
   ```bash
   # Build
   npm run build
   
   # Upload
   gsutil -m cp -r dist/* gs://your-bucket/
   
   # Set public access
   gsutil iam ch allUsers:objectViewer gs://your-bucket
   ```

---

## SSL/HTTPS Configuration

### Using Let's Encrypt (Free)

**With Nginx:**

```bash
# Install certbot
sudo apt-get install certbot python3-certbot-nginx

# Get certificate
sudo certbot --nginx -d yourdomain.com -d www.yourdomain.com

# Auto-renewal
sudo certbot renew --dry-run
```

**Nginx Configuration:**

```nginx
server {
    listen 80;
    server_name yourdomain.com;
    return 301 https://$server_name$request_uri;
}

server {
    listen 443 ssl http2;
    server_name yourdomain.com;

    ssl_certificate /etc/letsencrypt/live/yourdomain.com/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/yourdomain.com/privkey.pem;

    location / {
        root /usr/share/nginx/html;
        try_files $uri $uri/ /index.html;
    }

    location /api {
        proxy_pass http://backend:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

---

## Environment Variables

### Production Backend (.env)

```env
# Database
DATABASE_URL="postgresql://user:password@host:5432/database?sslmode=require"

# JWT
JWT_SECRET="use-a-strong-random-secret-minimum-32-characters-long"

# Server
PORT=3000
NODE_ENV=production

# Optional: Logging
LOG_LEVEL=error

# Optional: CORS
CORS_ORIGIN=https://yourdomain.com
```

### Production Frontend (.env)

```env
VITE_API_URL=https://api.yourdomain.com
```

---

## Database Migrations

### Running Migrations in Production

```bash
# Using Prisma
npx prisma migrate deploy

# Or with Docker
docker-compose exec backend npx prisma migrate deploy
```

### Backup Before Migration

```bash
# PostgreSQL backup
pg_dump -U username -d database > backup.sql

# Restore if needed
psql -U username -d database < backup.sql
```

---

## Monitoring and Logging

### Application Monitoring

**Recommended Tools:**
- Sentry (Error tracking)
- LogRocket (Session replay)
- New Relic (APM)
- Datadog (Infrastructure)

**Setup Sentry:**

```bash
npm install @sentry/node @sentry/tracing
```

```javascript
// backend/src/server.js
import * as Sentry from "@sentry/node";

Sentry.init({
  dsn: process.env.SENTRY_DSN,
  environment: process.env.NODE_ENV,
  tracesSampleRate: 1.0,
});

app.use(Sentry.Handlers.requestHandler());
app.use(Sentry.Handlers.errorHandler());
```

### Database Monitoring

```bash
# Enable slow query log
ALTER DATABASE tasktracker SET log_min_duration_statement = 1000;

# Monitor connections
SELECT * FROM pg_stat_activity;

# Check database size
SELECT pg_size_pretty(pg_database_size('tasktracker'));
```

---

## Performance Optimization

### Backend Optimization

1. **Enable Compression**
```javascript
import compression from 'compression';
app.use(compression());
```

2. **Add Rate Limiting**
```javascript
import rateLimit from 'express-rate-limit';

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100 // limit each IP to 100 requests per windowMs
});

app.use('/api/', limiter);
```

3. **Database Connection Pooling**
```javascript
// Already handled by Prisma
// Configure in DATABASE_URL: ?connection_limit=10
```

### Frontend Optimization

1. **Code Splitting**
```javascript
// Already supported by Vite
const Dashboard = lazy(() => import('./pages/Dashboard'));
```

2. **CDN for Assets**
- Use CloudFront, Cloudflare, or similar
- Configure in Vite config

3. **Caching Headers**
```nginx
location ~* \.(js|css|png|jpg|jpeg|gif|ico|svg)$ {
    expires 1y;
    add_header Cache-Control "public, immutable";
}
```

---

## Security Hardening

### Backend Security

1. **Helmet.js**
```javascript
import helmet from 'helmet';
app.use(helmet());
```

2. **CORS Configuration**
```javascript
app.use(cors({
  origin: process.env.CORS_ORIGIN,
  credentials: true
}));
```

3. **Environment Variables**
- Never commit .env files
- Use secrets management (AWS Secrets Manager, etc.)

### Database Security

1. **SSL Connection**
```env
DATABASE_URL="postgresql://user:pass@host:5432/db?sslmode=require"
```

2. **Least Privilege**
- Create separate database user for application
- Grant only necessary permissions

3. **Regular Backups**
```bash
# Daily backup cron job
0 2 * * * pg_dump -U user database > /backups/db_$(date +\%Y\%m\%d).sql
```

---

## Scaling Strategies

### Horizontal Scaling

1. **Load Balancer**
   - AWS ALB
   - Google Cloud Load Balancing
   - Nginx

2. **Multiple Backend Instances**
   - Stateless design (JWT)
   - Shared database
   - Session storage in Redis if needed

3. **Database Read Replicas**
   - Master for writes
   - Replicas for reads

### Vertical Scaling

1. **Increase Server Resources**
   - More CPU
   - More RAM
   - Faster disk (SSD)

2. **Database Optimization**
   - Add indexes
   - Optimize queries
   - Increase connection pool

---

## Rollback Strategy

### Quick Rollback

**Docker:**
```bash
# Tag current version
docker tag backend:latest backend:v1.0.0

# Deploy new version
docker-compose up -d --build

# Rollback if needed
docker tag backend:v1.0.0 backend:latest
docker-compose up -d
```

**Git-based:**
```bash
# Revert to previous commit
git revert HEAD
git push

# Or reset to specific version
git reset --hard <commit-hash>
git push --force
```

### Database Rollback

```bash
# Prisma doesn't support down migrations
# Manual rollback required

# Restore from backup
psql -U user -d database < backup.sql
```

---

## Health Checks

### Backend Health Endpoint

```javascript
// Already implemented
app.get('/health', (req, res) => {
  res.json({ 
    status: 'ok', 
    timestamp: new Date().toISOString(),
    uptime: process.uptime()
  });
});
```

### Monitoring Health

```bash
# Simple check
curl https://api.yourdomain.com/health

# With monitoring service
# Configure UptimeRobot, Pingdom, or similar
```

---

## Post-Deployment

### Verification Checklist

- [ ] Application is accessible
- [ ] Login works
- [ ] All features functional
- [ ] Database connected
- [ ] SSL certificate valid
- [ ] Monitoring active
- [ ] Backups running
- [ ] Logs accessible
- [ ] Performance acceptable
- [ ] Error tracking working

### Documentation

- [ ] Update README with production URL
- [ ] Document deployment process
- [ ] Create runbook for common issues
- [ ] Document rollback procedure
- [ ] Update API documentation

---

## Maintenance

### Regular Tasks

**Daily:**
- Check error logs
- Monitor performance metrics
- Verify backups completed

**Weekly:**
- Review security alerts
- Check disk space
- Analyze slow queries

**Monthly:**
- Update dependencies
- Review and rotate logs
- Test backup restoration
- Security audit

---

## Cost Optimization

### Free Tier Options

**Complete Free Stack:**
- Frontend: Vercel/Netlify (Free tier)
- Backend: Railway/Render (Free tier)
- Database: Supabase (Free tier)

**Estimated Costs (Paid):**
- Small: $20-50/month
- Medium: $100-200/month
- Large: $500+/month

### Cost Reduction Tips

1. Use managed services (less maintenance)
2. Enable auto-scaling (pay for what you use)
3. Use CDN for static assets
4. Optimize database queries
5. Implement caching
6. Use spot instances (AWS)

---

## Support and Maintenance

### Monitoring Alerts

Set up alerts for:
- Server down
- High error rate
- Slow response times
- Database connection issues
- Disk space low
- SSL certificate expiring

### Incident Response

1. **Detect:** Monitoring alerts
2. **Assess:** Check logs and metrics
3. **Respond:** Fix or rollback
4. **Document:** Post-mortem report
5. **Prevent:** Implement safeguards

---

## Conclusion

This guide covers the main deployment scenarios. Choose the option that best fits your:
- Budget
- Technical expertise
- Scalability needs
- Maintenance capacity

For production use, always:
- Test thoroughly before deploying
- Have a rollback plan
- Monitor actively
- Keep backups
- Document everything

Good luck with your deployment! 🚀
