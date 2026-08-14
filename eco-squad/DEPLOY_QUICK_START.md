# Deployment Quick Reference

## 🌐 URLs

### Local Development
- **Sales Page**: http://localhost:8081/sales-page.html
- **Demo Template**: http://localhost:8081/index.html

### Production (After Deployment)
- **Sales Page**: https://app.transtechnologies.com/cardiomobile-pro/sales-page.html
- **Demo Template**: https://app.transtechnologies.com/cardiomobile-pro/index.html

---

## 🚀 One-Command Deployment

```bash
./deploy.sh
```

That's it! The script handles everything automatically.

---

## 📋 What You Need Before Deploying

1. **SSH Access** to dev148@109.123.243.148
2. **DNS Configured** for app.transtechnologies.com → 109.123.243.148
3. **Web Server** installed (Apache or Nginx)
4. **Project Files** in: `/mnt/c/Users/harri/designProject2020/eco-squad`

---

## ✅ Pre-Deployment Checklist

- [ ] Test locally: http://localhost:8081/sales-page.html
- [ ] Update contact email in sales-page.html
- [ ] Update phone number if needed
- [ ] Review pricing ($899, $2,499, $4,999)
- [ ] Test contact form locally
- [ ] Verify SSH access: `ssh dev148@109.123.243.148`

---

## 🐛 Quick Troubleshooting

### SSH Connection Failed?
```bash
ssh dev148@109.123.243.148
```
If this doesn't work, check your SSH keys or password.

### Sales Page Not Loading Locally?
```bash
# Check if server is running
curl -I http://localhost:8081/sales-page.html

# Should show: HTTP Status: 200
```

### After Deployment - 404 Error?
The web server might need configuration. See DEPLOYMENT.md for Apache/Nginx setup.

---

## 💰 Pricing Summary

| Tier | Price | Target Customer |
|------|-------|----------------|
| Template Only | $899 | Developers |
| Professional | $2,499 | Small Practices |
| Enterprise | $4,999 | Large Practices |

---

## 📞 Need Help?

- **Full Guide**: See DEPLOYMENT.md
- **Summary**: See SALES_PAGE_SUMMARY.md
- **Server**: ssh dev148@109.123.243.148

---

**Status**: ✅ Ready to Deploy!
