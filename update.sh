##-   UPDATE ONLINE PROJECT   -##



#// git rm (--cached) <file> then commit			#// be carefull and have backups
echo "GIT: username:"
git config user.name "GiorgoVip" ; git config user.name

echo "GIT: email:"
git config user.email

##########################
##########################


#git remote add origin https://try.gogs.io/Giorgo/RPG.git #// reset with git config remote.origin.url (<url>)

git branch -M main

##########################
git add --all

git status


echo "Commit comment: "
read commit

git commit -m $commit


git push -u origin main --force


git config --local credential.helper cache
