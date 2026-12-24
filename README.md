# Shardi Express website

Needs Node.js 20.19 or newer.

```bash
npm install
npm run dev
```

Open the address it prints, normally http://localhost:5173.

## Photos
See PHOTOS.md for every slot, its shape and the shot to find.

## Put it online (Nginx)
```bash
npm run build
ssh -t USER@SERVER 'sudo mkdir -p /var/www/shardi && sudo chown $USER /var/www/shardi'
rsync -av --delete dist/ USER@SERVER:/var/www/shardi/
```
Copy `deploy/nginx.conf` to `/etc/nginx/sites-available/shardi`, set your domain, then:

```bash
sudo ln -s /etc/nginx/sites-available/shardi /etc/nginx/sites-enabled/
sudo nginx -t && sudo systemctl reload nginx
sudo certbot --nginx -d YOUR_DOMAIN
```

It is a static site, so it needs no PM2 process and no port.
