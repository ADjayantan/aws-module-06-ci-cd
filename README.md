# Release log | Module 06

[Live release](https://adjayantan.github.io/aws-module-06-ci-cd/) · [Workflow runs](https://github.com/ADjayantan/aws-module-06-ci-cd/actions) · [Learning notes](https://docs.google.com/document/d/1JEArGutpxkOHpOKZELVc5kOle6HfU153FSE6zsxYqO0/edit?usp=drivesdk)

A GitHub Actions pipeline publishes a small version page. Its links answer two questions. Which commit is live? Which run shipped it?

1. Edit `page.html` on a branch and run `node --test release.test.mjs` with Node.js 24.
2. Commit the change and open a pull request against main. CI tests the real template, validates the revision and builds the page. Pull requests cannot publish.
3. On a push to main, a successful build uploads only `dist`. The publish job uses a short-lived identity token to deploy the artifact to GitHub Pages.
4. Check the live commit and run links. If the release is wrong, revert the change in a new commit and merge the fix through the same checks.

The workflow also supports manual runs on main. The site uses GitHub Pages. The notes map these stages to AWS CodePipeline and CodeBuild.

Jayantan AD | Codomax Digital Solutions
