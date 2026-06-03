# 🚀 GitHub Setup Guide - Push Your Project

Follow these steps to connect your project to GitHub using SSH.

---

## Step 1: Check if You Have SSH Keys

Open your terminal and run:

```bash
ls -al ~/.ssh
```

**What to look for:**
- If you see files like `id_ed25519` and `id_ed25519.pub` (or `id_rsa` and `id_rsa.pub`), you already have SSH keys! **Skip to Step 3**.
- If you get "No such file or directory" or don't see these files, continue to Step 2.

---

## Step 2: Generate New SSH Keys (if needed)

Run this command (replace with your GitHub email):

```bash
ssh-keygen -t ed25519 -C "your_email@example.com"
```

**What will happen:**
1. It asks: "Enter a file in which to save the key" → Press **Enter** (use default)
2. It asks: "Enter passphrase" → Press **Enter** (or create a password if you want)
3. It asks: "Enter same passphrase again" → Press **Enter** again

✅ Your SSH key is now created!

---

## Step 3: Start the SSH Agent

Run:

```bash
eval "$(ssh-agent -s)"
```

You should see something like: `Agent pid 12345`

---

## Step 4: Add Your SSH Key to the Agent

Run:

```bash
ssh-add ~/.ssh/id_ed25519
```

*Note: If you have an older RSA key, use `ssh-add ~/.ssh/id_rsa` instead.*

✅ Key added to agent!

---

## Step 5: Copy Your Public SSH Key

Run:

```bash
cat ~/.ssh/id_ed25519.pub
```

This will display your public key. It looks something like:

```
ssh-ed25519 AAAAC3NzaC1lZDI1NTE5AAAAIJl3dIeudNqd0DPMRD6OIh65A9stvvjJrzQOT8wL9wM7 your_email@example.com
```

**Select and copy the entire output** (Command+C on Mac).

---

## Step 6: Add SSH Key to Your GitHub Account

1. **Go to GitHub Settings:**
   - Visit: https://github.com/settings/keys
   - Or: Click your profile picture → Settings → SSH and GPG keys

2. **Click "New SSH key"** (green button in the top right)

3. **Fill in the form:**
   - **Title**: Give it a name like "MacBook Pro" or "Andy's Laptop"
   - **Key type**: Select "Authentication Key"
   - **Key**: Paste the key you copied (Command+V)

4. **Click "Add SSH key"**

5. You may need to confirm with your GitHub password

✅ SSH key added to GitHub!

---

## Step 7: Test Your SSH Connection

Run:

```bash
ssh -T git@github.com
```

**What to expect:**
- First time: It asks "Are you sure you want to continue connecting?" → Type `yes` and press Enter
- You should see: `Hi andyang06! You've successfully authenticated...`

✅ SSH connection working!

---

## Step 8: Change Your Git Remote to SSH

Navigate to your project and change the remote URL:

```bash
cd "/Users/andyyang/Desktop/projects/ai hotel concierge"
git remote set-url origin git@github.com:andyang06/AI-Hotel-Concierge.git
```

Verify it worked:

```bash
git remote -v
```

You should see:
```
origin  git@github.com:andyang06/AI-Hotel-Concierge.git (fetch)
origin  git@github.com:andyang06/AI-Hotel-Concierge.git (push)
```

---

## Step 9: Push Your Code to GitHub! 🎉

Finally, push your code:

```bash
git push -u origin main
```

**What will happen:**
- You'll see upload progress
- All 17 files will be pushed to GitHub
- Your repository will be fully updated!

✅ **SUCCESS!** Visit https://github.com/andyang06/AI-Hotel-Concierge to see your project!

---

## 🆘 Troubleshooting

### "Permission denied (publickey)"
- Make sure you completed Step 6 (adding key to GitHub)
- Try running `ssh -T git@github.com` to test connection

### "Could not resolve hostname"
- Check your internet connection
- Make sure you typed the URL correctly

### "Repository not found"
- Make sure the repository exists at https://github.com/andyang06/AI-Hotel-Concierge
- Check that you have access to the repository

---

## 📝 Quick Reference - All Commands in Order

```bash
# 1. Check for existing keys
ls -al ~/.ssh

# 2. Generate new key (if needed)
ssh-keygen -t ed25519 -C "your_email@example.com"

# 3. Start SSH agent
eval "$(ssh-agent -s)"

# 4. Add key to agent
ssh-add ~/.ssh/id_ed25519

# 5. Copy public key
cat ~/.ssh/id_ed25519.pub
# → Copy the output and add to GitHub at https://github.com/settings/keys

# 6. Test connection
ssh -T git@github.com

# 7. Set remote to SSH
cd "/Users/andyyang/Desktop/projects/ai hotel concierge"
git remote set-url origin git@github.com:andyang06/AI-Hotel-Concierge.git

# 8. Push to GitHub
git push -u origin main
```

---

## ✨ You're All Set!

Once you complete these steps, your beautiful Lumiere Hotel Concierge app will be live on GitHub!

Need help? Let me know which step you're on and I'll assist you! 🚀
