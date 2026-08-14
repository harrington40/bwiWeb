# Deployment Guide - CardioMobile Pro Sales Page

## Deployment Target
- **Server**: dev148@109.123.243.148
- **Domain**: app.transtechnologies.com
- **Page URL**: https://app.transtechnologies.com/cardiomobile-pro

## Prerequisites
- SSH access to the server (dev148 user)
- Domain DNS configured to point to 109.123.243.148
- Web server (Apache/Nginx) installed on server

---

## Option 1: Manual SCP Deployment (Recommended for First Time)

### Step 1: Create Deployment Package
From your local machine in the project directory:

```bash
# Navigate to project directory
cd /mnt/c/Users/harri/designProject2020/eco-squad

# Create a clean deployment package (excludes unnecessary files)
mkdir -p deploy-package
cp -r *.html css js deploy-package/
cp package.json README.md QUICKSTART.md deploy-package/

# Optional: Create a zip for backup
zip -r cardiomobile-pro-$(date +%Y%m%d).zip deploy-package/
```

### Step 2: Upload to Server via SCP

```bash
# Upload all files to server
scp -r deploy-package/* dev148@109.123.243.148:/var/www/app.transtechnologies.com/cardiomobile-pro/

# Or if you prefer rsync (more efficient for updates)
rsync -avz --progress deploy-package/ dev148@109.123.243.148:/var/www/app.transtechnologies.com/cardiomobile-pro/
```

### Step 3: Set Correct Permissions

```bash
# SSH into server
ssh dev148@109.123.243.148

# Set ownership and permissions
sudo chown -R www-data:www-data /var/www/app.transtechnologies.com/cardiomobile-pro
sudo chmod -R 755 /var/www/app.transtechnologies.com/cardiomobile-pro
sudo find /var/www/app.transtechnologies.com/cardiomobile-pro -type f -exec chmod 644 {} \;
```

---

## Option 2: Automated Deployment Script

Save this as `deploy.sh` in your project root:

```bash
#!/bin/bash

# Configuration
REMOTE_USER="dev148"
REMOTE_HOST="109.123.243.148"
REMOTE_PATH="/var/www/app.transtechnologies.com/cardiomobile-pro"
LOCAL_PATH="/mnt/c/Users/harri/designProject2020/eco-squad"

echo "🚀 Deploying CardioMobile Pro to app.transtechnologies.com..."

# Create temporary deployment directory
echo "📦 Preparing files..."
rm -rf /tmp/cardiomobile-deploy
mkdir -p /tmp/cardiomobile-deploy

# Copy files to temp directory
cp -r $LOCAL_PATH/*.html /tmp/cardiomobile-deploy/
cp -r $LOCAL_PATH/css /tmp/cardiomobile-deploy/
cp -r $LOCAL_PATH/js /tmp/cardiomobile-deploy/
cp $LOCAL_PATH/package.json /tmp/cardiomobile-deploy/
cp $LOCAL_PATH/README.md /tmp/cardiomobile-deploy/
cp $LOCAL_PATH/QUICKSTART.md /tmp/cardiomobile-deploy/

# Upload using rsync
echo "📤 Uploading to server..."
rsync -avz --progress \
  --exclude='node_modules' \
  --exclude='.git' \
  --exclude='*.md' \
  --exclude='deploy.sh' \
  /tmp/cardiomobile-deploy/ \
  $REMOTE_USER@$REMOTE_HOST:$REMOTE_PATH/

# Set permissions on server
echo "🔐 Setting permissions..."
ssh $REMOTE_USER@$REMOTE_HOST << 'ENDSSH'
sudo chown -R www-data:www-data /var/www/app.transtechnologies.com/cardiomobile-pro
sudo chmod -R 755 /var/www/app.transtechnologies.com/cardiomobile-pro
sudo find /var/www/app.transtechnologies.com/cardiomobile-pro -type f -exec chmod 644 {} \;
ENDSSH

# Cleanup
rm -rf /tmp/cardiomobile-deploy

echo "✅ Deployment complete!"
echo "🌐 Visit: https://app.transtechnologies.com/cardiomobile-pro"
```

Make it executable and run:
```bash
chmod +x deploy.sh
./deploy.sh
```

---

## Server Configuration

### Apache Virtual Host Configuration

Create file: `/etc/apache2/sites-available/app.transtechnologies.com.conf`

```apache
<VirtualHost *:80>
    ServerName app.transtechnologies.com
    ServerAdmin webmaster@transtechnologies.com
    
    DocumentRoot /var/www/app.transtechnologies.com
    
    <Directory /var/www/app.transtechnologies.com>
        Options -Indexes +FollowSymLinks
        AllowOverride All
        Require all granted
    </Directory>
    
    # Sales page alias
    Alias /cardiomobile-pro /var/www/app.transtechnologies.com/cardiomobile-pro
    
    <Directory /var/www/app.transtechnologies.com/cardiomobile-pro>
        Options -Indexes +FollowSymLinks
        AllowOverride All
        Require all granted
        DirectoryIndex sales-page.html index.html
    </Directory>
    
    ErrorLog ${APACHE_LOG_DIR}/app.transtechnologies.com-error.log
    CustomLog ${APACHE_LOG_DIR}/app.transtechnologies.com-access.log combined
</VirtualHost>
```

Enable site and reload:
```bash
sudo a2ensite app.transtechnologies.com.conf
sudo systemctl reload apache2
```

### Nginx Configuration

Create file: `/etc/nginx/sites-available/app.transtechnologies.com`

```nginx
server {
    listen 80;
    server_name app.transtechnologies.com;
    
    root /var/www/app.transtechnologies.com;
    index sales-page.html index.html;
    
    location /cardiomobile-pro {
        alias /var/www/app.transtechnologies.com/cardiomobile-pro;
        index sales-page.html index.html;
        try_files $uri $uri/ =404;
    }
    
    # Cache static assets
    location ~* \.(js|css|png|jpg|jpeg|gif|ico|svg)$ {
        expires 30d;
        add_header Cache-Control "public, immutable";
    }
    
    # Security headers
    add_header X-Frame-Options "SAMEORIGIN" always;
    add_header X-Content-Type-Options "nosniff" always;
    add_header X-XSS-Protection "1; mode=block" always;
    
    access_log /var/log/nginx/app.transtechnologies.com-access.log;
    error_log /var/log/nginx/app.transtechnologies.com-error.log;
}
```

Enable site and reload:
```bash
sudo ln -s /etc/nginx/sites-available/app.transtechnologies.com /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl reload nginx
```

---

## SSL Certificate Setup (Recommended)

### Using Let's Encrypt (Free)

```bash
# Install Certbot
sudo apt update
sudo apt install certbot python3-certbot-apache  # For Apache
# OR
sudo apt install certbot python3-certbot-nginx   # For Nginx

# Get certificate
sudo certbot --apache -d app.transtechnologies.com
# OR
sudo certbot --nginx -d app.transtechnologies.com

# Auto-renewal is set up automatically
# Test renewal:
sudo certbot renew --dry-run
```

---

## DNS Configuration

Ensure your domain DNS has the following records:

```
Type    Name    Value               TTL
A       @       109.123.243.148     3600
A       app     109.123.243.148     3600
CNAME   www     app.transtechnologies.com  3600
```

---

## Post-Deployment Checklist

- [ ] Sales page accessible at: https://app.transtechnologies.com/cardiomobile-pro/sales-page.html
- [ ] Main template demo accessible at: https://app.transtechnologies.com/cardiomobile-pro/index.html
- [ ] All CSS and JS files loading correctly (check browser console)
- [ ] Contact form working (check browser console for submission logs)
- [ ] Responsive design working on mobile devices
- [ ] SSL certificate installed and HTTPS working
- [ ] Links between sales page and demo working
- [ ] All images and assets loading

---

## Quick Test Commands

```bash
# Test if server is reachable
ping 109.123.243.148

# Test HTTP response
curl -I http://app.transtechnologies.com/cardiomobile-pro/sales-page.html

# Test HTTPS response
curl -I https://app.transtechnologies.com/cardiomobile-pro/sales-page.html

# Check file permissions
ssh dev148@109.123.243.148 "ls -la /var/www/app.transtechnologies.com/cardiomobile-pro"
```

---

## Troubleshooting

### 403 Forbidden Error
```bash
# Check permissions
sudo chmod -R 755 /var/www/app.transtechnologies.com/cardiomobile-pro
sudo chown -R www-data:www-data /var/www/app.transtechnologies.com/cardiomobile-pro
```

### 404 Not Found Error
```bash
# Verify files exist
ls -la /var/www/app.transtechnologies.com/cardiomobile-pro/

# Check Apache/Nginx configuration
sudo apache2ctl configtest  # Apache
sudo nginx -t               # Nginx
```

### CSS/JS Not Loading
- Check browser console for errors
- Verify file paths are correct (relative paths)
- Check server logs: `sudo tail -f /var/log/apache2/error.log` or `/var/log/nginx/error.log`

---

## Updating the Site

After making local changes:

```bash
# Quick update
./deploy.sh

# Or manual rsync
rsync -avz --progress --exclude='node_modules' --exclude='.git' \
  /mnt/c/Users/harri/designProject2020/eco-squad/ \
  dev148@109.123.243.148:/var/www/app.transtechnologies.com/cardiomobile-pro/
```

---

## Monitoring & Analytics

### Add Google Analytics (Optional)

Add before closing `</head>` tag in sales-page.html:

```html
<!-- Global site tag (gtag.js) - Google Analytics -->
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_MEASUREMENT_ID');
</script>
```

### Server Monitoring

```bash
# Monitor access logs
sudo tail -f /var/log/apache2/app.transtechnologies.com-access.log

# Monitor error logs
sudo tail -f /var/log/apache2/app.transtechnologies.com-error.log
```

---

## Support

For deployment issues, contact:
- **Email**: support@transtechnologies.com
- **Server Admin**: dev148@109.123.243.148

---

## Next Steps After Deployment

1. **Set up email forwarding** for contact form submissions
2. **Configure payment gateway** integration (Stripe/PayPal)
3. **Set up automated backups** of the site
4. **Monitor conversion rates** using analytics
5. **A/B test pricing** to optimize sales

---

**Last Updated**: $(date +"%Y-%m-%d")
**Version**: 1.0.0
