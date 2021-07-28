# SOS-Racisme

guide to using github in this project and some rules for good practices

first of all clone the project with:

$ git clone https://github.com/JaiderMateo/SOS-Racisme.git


now get the last version of the code (probably if you just cloned the code you already have a updated version):

$ git pull origin develop


to see all the branches use:

$ git show-branch

or

$ git branch 

(you are working on the one next to the asterisk)



identify your brach (it has this formart: dev-yourName) and work in this branch, *only in this branch*


$ git checkout dev-yourName



if you work and you want to see post it on the remote repository you can use:

$ git pull origin dev-yourName

$ git add *

$ git commit -m "message"

$ git push origin dev-yourName



finally if you already code your tasks and you want to post them so everybody can see them use:


$ git add *

$ git commit -m "message about the tasks you have done"

$ git checkout main

$ git merge dev-yourName

$ git pull origin develop

$ git add * 

$ git commit -m "message to save the update verison"

$ git push origin develop

$ git chechout dev-yourName


if you are asking why that much commands is because you have to do the command from main branch and then
come back to your branch for your future contributions



RULES ABOUT CODING
- not too long lines of code
- a good identation
- globals comments about a component, endpoint, long functions, etc
- meanful names variables
- not push if it doesn't work or doesn't work very well
- keep good practices

holaa