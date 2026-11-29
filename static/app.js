dbus-1                         mke2fs.conf             subgid-
debconf.conf                   modprobe.d              subuid
debian_version                 modules                 subuid-
debuginfod                     modules-load.d          sudo.conf
default                        mtab                    sudo_logsrvd.conf
deluser.conf                   multipath               sudoers
depmod.d                       multipath.conf          sudoers.d
dhcp                           mysql                   supercat
dhcpcd.conf                    nanorc                  sysctl.d
dpkg                           needrestart             sysstat
dracut.conf                    netconfig               systemd
dracut.conf.d                  netplan                 terminfo
e2scrub.conf                   network                 tmpfiles.d
environment                    networkd-dispatcher     tpm2-tss
ethertypes                     networks                ubuntu-advantage
fstab                          newt                    ucf.conf
fuse.conf                      nftables.conf           udev
fwupd                          nginx                   udisks2
gai.conf                       nsswitch.conf           ufw
gnutls                         opt                     update-manager
gprofng.rc                     os-release              update-motd.d
groff                          overlayroot.conf        update-notifier
group                          overlayroot.local.conf  usb_modeswitch.conf
group-                         pam.conf                usb_modeswitch.d
grub.d                         pam.d                   vconsole.conf
gshadow                        passwd                  viikko2.env
gshadow-                       passwd-                 vim
gss                            perl                    vmware-tools
hdparm.conf                    pki                     vtrgb
host.conf                      plymouth                wgetrc
hostname                       pm                      xattr.conf
hosts                          polkit-1                xdg
hosts.allow                    ppp                     xml
hosts.deny                     profile                 zsh_command_not_found
init.d                         profile.d
ubuntu@daniel-linux:/etc$ cd nginx/
ubuntu@daniel-linux:/etc/nginx$ ls
conf.d          koi-utf     modules       scgi_params      snippets
fastcgi.conf    koi-win     nginx.conf    sites-available  uwsgi_params
fastcgi_params  mime.types  proxy_params  sites-enabled    win-utf
ubuntu@daniel-linux:/etc/nginx$ cd sites-available/
ubuntu@daniel-linux:/etc/nginx/sites-available$ ls ..
conf.d          koi-utf     modules       scgi_params      snippets
fastcgi.conf    koi-win     nginx.conf    sites-available  uwsgi_params
fastcgi_params  mime.types  proxy_params  sites-enabled    win-utf
ubuntu@daniel-linux:/etc/nginx/sites-available$ cd ..
ubuntu@daniel-linux:/etc/nginx$ ls
conf.d          koi-utf     modules       scgi_params      snippets
fastcgi.conf    koi-win     nginx.conf    sites-available  uwsgi_params
fastcgi_params  mime.types  proxy_params  sites-enabled    win-utf
ubuntu@daniel-linux:/etc/nginx$ cd conf.d/
ubuntu@daniel-linux:/etc/nginx/conf.d$ ls
default.conf
ubuntu@daniel-linux:/etc/nginx/conf.d$ sudo nano default.conf
ubuntu@daniel-linux:/etc/nginx/conf.d$ sudo nano default.conf
ubuntu@daniel-linux:/etc/nginx/conf.d$ sudo nginx -t && sudo systemctl reload nginx
sudo nginx -T | grep -n 'snippets/chatapp'
nginx: [emerg] open() "/etc/nginx/snippets/chatapp.conf" failed (2: No such file or directory) in /etc/nginx/conf.d/default.conf:27
nginx: configuration file /etc/nginx/nginx.conf test failed
nginx: [emerg] open() "/etc/nginx/snippets/chatapp.conf" failed (2: No such file or directory) in /etc/nginx/conf.d/default.conf:27
nginx: configuration file /etc/nginx/nginx.conf test failed
ubuntu@daniel-linux:/etc/nginx/conf.d$ cd ..
ubuntu@daniel-linux:/etc/nginx$ cd ..
ubuntu@daniel-linux:/etc$ cd ..
ubuntu@daniel-linux:/$ cd ..
ubuntu@daniel-linux:/$ sudo nginx -T | grep -n 'snippets/chatapp'
nginx: [emerg] open() "/etc/nginx/snippets/chatapp.conf" failed (2: No such file or directory) in /etc/nginx/conf.d/default.conf:27
nginx: configuration file /etc/nginx/nginx.conf test failed
ubuntu@daniel-linux:/$ sudo nginx -t && sudo systemctl reload nginx
sudo nginx -T | grep -n 'snippets/chatapp'
nginx: [emerg] open() "/etc/nginx/snippets/chatapp.conf" failed (2: No such file or directory) in /etc/nginx/conf.d/default.conf:27
nginx: configuration file /etc/nginx/nginx.conf test failed
nginx: [emerg] open() "/etc/nginx/snippets/chatapp.conf" failed (2: No such file or directory) in /etc/nginx/conf.d/default.conf:27
nginx: configuration file /etc/nginx/nginx.conf test failed
ubuntu@daniel-linux:/$ ^C
ubuntu@daniel-linux:/$ cd etc
ubuntu@daniel-linux:/etc$ ls
ModemManager                   initramfs-tools         protocols
PackageKit                     inputrc                 python3
X11                            iscsi                   python3.14
adduser.conf                   issue                   rc0.d
alternatives                   issue.net               rc1.d
apache2                        kernel                  rc2.d
apparmor                       landscape               rc3.d
apparmor.d                     ld.so.cache             rc4.d
apport                         ld.so.conf              rc5.d
apt                            ld.so.conf.d            rc6.d
bash.bashrc                    ldap                    rcS.d
bash_completion                legal                   resolv.conf
bash_completion.d              libaudit.conf           rmt
bindresvport.blacklist         libblockdev             rpc
binfmt.d                       libibverbs.d            rsyslog.conf
ca-certificates                libnl-3                 rsyslog.d
ca-certificates.conf           locale.conf             screenrc
ca-certificates.conf.dpkg-old  locale.gen              security
chrony                         localtime               selinux
cloud                          logcheck                sensors.d
console-setup                  login.defs              sensors3.conf
credstore                      logrotate.conf          services
credstore.encrypted            logrotate.d             sgml
cron.d                         lsb-release             shadow
cron.daily                     lvm                     shadow-
cron.hourly                    machine-id              shells
cron.monthly                   magic                   skel
cron.weekly                    magic.mime              sos
cron.yearly                    manpath.config          ssh
crontab                        mdadm                   ssl
crypttab                       mime.types              subgid
dbus-1                         mke2fs.conf             subgid-
debconf.conf                   modprobe.d              subuid
debian_version                 modules                 subuid-
debuginfod                     modules-load.d          sudo.conf
default                        mtab                    sudo_logsrvd.conf
deluser.conf                   multipath               sudoers
depmod.d                       multipath.conf          sudoers.d
dhcp                           mysql                   supercat
dhcpcd.conf                    nanorc                  sysctl.d
dpkg                           needrestart             sysstat
dracut.conf                    netconfig               systemd
dracut.conf.d                  netplan                 terminfo
e2scrub.conf                   network                 tmpfiles.d
environment                    networkd-dispatcher     tpm2-tss
ethertypes                     networks                ubuntu-advantage
fstab                          newt                    ucf.conf
fuse.conf                      nftables.conf           udev
fwupd                          nginx                   udisks2
gai.conf                       nsswitch.conf           ufw
gnutls                         opt                     update-manager
gprofng.rc                     os-release              update-motd.d
groff                          overlayroot.conf        update-notifier
group                          overlayroot.local.conf  usb_modeswitch.conf
group-                         pam.conf                usb_modeswitch.d
grub.d                         pam.d                   vconsole.conf
gshadow                        passwd                  viikko2.env
gshadow-                       passwd-                 vim
gss                            perl                    vmware-tools
hdparm.conf                    pki                     vtrgb
host.conf                      plymouth                wgetrc
hostname                       pm                      xattr.conf
hosts                          polkit-1                xdg
hosts.allow                    ppp                     xml
hosts.deny                     profile                 zsh_command_not_found
init.d                         profile.d
ubuntu@daniel-linux:/etc$ cd nginx/
ubuntu@daniel-linux:/etc/nginx$ ls
conf.d          koi-utf     modules       scgi_params      snippets
fastcgi.conf    koi-win     nginx.conf    sites-available  uwsgi_params
fastcgi_params  mime.types  proxy_params  sites-enabled    win-utf
ubuntu@daniel-linux:/etc/nginx$ mkdir snippets
mkdir: snippets: File exists
ubuntu@daniel-linux:/etc/nginx$ ls
conf.d          koi-utf     modules       scgi_params      snippets
fastcgi.conf    koi-win     nginx.conf    sites-available  uwsgi_params
fastcgi_params  mime.types  proxy_params  sites-enabled    win-utf
ubuntu@daniel-linux:/etc/nginx$ cd snippets/
ubuntu@daniel-linux:/etc/nginx/snippets$ ls
fastcgi-php.conf  snakeoil.conf
ubuntu@daniel-linux:/etc/nginx/snippets$ cd ..
ubuntu@daniel-linux:/etc/nginx$ cd ..
ubuntu@daniel-linux:/etc$ cd ..
ubuntu@daniel-linux:/$ cd ..
ubuntu@daniel-linux:/$ ls
bin   data  etc   lib    lost+found  mnt  proc  run   snap  sys  usr
boot  dev   home  lib64  media       opt  root  sbin  srv   tmp  var
ubuntu@daniel-linux:/$ cd home
ubuntu@daniel-linux:/home$ ls
ubuntu
ubuntu@daniel-linux:/home$ cd ubuntu
ubuntu@daniel-linux:~$ ls
dad  viikko2  viikko3  viikko5
ubuntu@daniel-linux:~$ cd ..
ubuntu@daniel-linux:/home$ cd ..
ubuntu@daniel-linux:/$ cd ..
ubuntu@daniel-linux:/$ cd ..
ubuntu@daniel-linux:/$ cd etcx
-bash: cd: etcx: No such file or directory
ubuntu@daniel-linux:/$ cd etc
ubuntu@daniel-linux:/etc$ cd nginx/
ubuntu@daniel-linux:/etc/nginx$ cd conf.d/
ubuntu@daniel-linux:/etc/nginx/conf.d$ sudo nano default.conf
ubuntu@daniel-linux:/etc/nginx/conf.d$ ls
default.conf
ubuntu@daniel-linux:/etc/nginx/conf.d$ cd ..
ubuntu@daniel-linux:/etc/nginx$ ls
conf.d          koi-utf     modules       scgi_params      snippets
fastcgi.conf    koi-win     nginx.conf    sites-available  uwsgi_params
fastcgi_params  mime.types  proxy_params  sites-enabled    win-utf
ubuntu@daniel-linux:/etc/nginx$ sudo nano chatapp.conf
ubuntu@daniel-linux:/etc/nginx$ ls
chatapp.conf    koi-utf     nginx.conf       sites-enabled
conf.d          koi-win     proxy_params     snippets
fastcgi.conf    mime.types  scgi_params      uwsgi_params
fastcgi_params  modules     sites-available  win-utf
ubuntu@daniel-linux:/etc/nginx$ cd ..
ubuntu@daniel-linux:/etc$ cd ..
ubuntu@daniel-linux:/$ cd ..
ubuntu@daniel-linux:/$ ls home/ubuntu
dad  viikko2  viikko3  viikko5
ubuntu@daniel-linux:/$ ls
bin   data  etc   lib    lost+found  mnt  proc  run   snap  sys  usr
boot  dev   home  lib64  media       opt  root  sbin  srv   tmp  var
ubuntu@daniel-linux:/$ cd home/ubuntu
ubuntu@daniel-linux:~$ cd viikko5
ubuntu@daniel-linux:~/viikko5$ ls
ubuntu@daniel-linux:~/viikko5$ sudo nano app.py
ubuntu@daniel-linux:~/viikko5$ ös
ös: command not found
ubuntu@daniel-linux:~/viikko5$ ls
app.py
ubuntu@daniel-linux:~/viikko5$ sudo nano db.py
ubuntu@daniel-linux:~/viikko5$ sudo nano test_app.py
ubuntu@daniel-linux:~/viikko5$ mkdir templates
ubuntu@daniel-linux:~/viikko5$ cd templates
ubuntu@daniel-linux:~/viikko5/templates$ sudo nano index.html
ubuntu@daniel-linux:~/viikko5/templates$ cd ..
ubuntu@daniel-linux:~/viikko5$ mkdir static
ubuntu@daniel-linux:~/viikko5$ cd static/
ubuntu@daniel-linux:~/viikko5/static$ sudo nano app.js
  GNU nano 8.7.1                        app.js *
    form.requestSubmit();
  }
});

newChatBtn.addEventListener("click", () => {
  sessionId = getSessionId(true);
  clearMessages();
  input.focus();
});

loadHistory();



