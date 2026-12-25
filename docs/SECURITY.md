# Security Policy

## Supported versions

Only the latest state of keifu-balloon receives security fixes. This is a
small prototype maintained by one person, so fixes land as new commits
rather than as backports.

## Reporting a vulnerability

Please report security issues privately through GitHub's private
vulnerability reporting: open the **Security** tab of this repository and
choose **Report a vulnerability**. That keeps the details between you and
the maintainer until a fix is out.

Please do not open a public issue for a security problem.

When you report, it helps to include:

- What you found and where (file, function, or input)
- A minimal example that shows the problem, if you have one
- What you expected to happen instead

## What to expect

- An acknowledgement within about a week. This project is maintained in
  spare time, so replies can be slow, but every report is read.
- If the report is valid, a fix and a note in the commit history. Credit
  is given unless you would rather stay anonymous.
- If it is not a security issue, an explanation of why, and the
  conversation can move to a public issue.

## Scope

keifu-balloon is a static single-file HTML page plus prototype scripts.
It runs entirely in the user's browser or on the user's machine, with no
server component, no accounts, and no telemetry. Reports about the code
in this repository are in scope.
