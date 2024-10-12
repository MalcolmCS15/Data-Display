> **GETTING STARTED:** You should likely start with the `/mock` folder from your solution code for the mock gearup.

# Project Details

Our project is split into a header and body.

The header contains a title and a login button whose current state allows the body of the program to appear. It will change into a sign out button after logging in.

The body contains a div for displaying the data, and a bottom part for selecting datasets. The data display is dependent on a useState which is changed by a dropdown menu and "Load" button in the bottom part. Only one dataset may be displayed at a time.

# Design Choices

Our internal design stayed pretty much consistent with the gear up. We thought it was logical and was organized nicely. We did change the name of SelectHistory to LoadData as that made more sense. Our design choices therefore were all stylistic. We thought the header looked better with the button to the right and the title to the left. We styled our table, and also made it so the button and dropdown on the bottom did not extend past the bottom of the screen.

# Errors/Bugs

None.

# Tests

We tested extensively using playwright codegen. All buttons were pressed in all orders, and our testing suite reflects that. We encountered no errors testing.

# How to

Press the buttons! You must login before accessing the data, and make sure to press "Submit" to make the data change to your desired dataset. Very self-explanatory.

# Collaboration

We worked together as a team and used ChatGPT(Oct 11 Version) extensively to help produce syntax in the new language. Given we don't know how any of the languages worked, we asked it for the syntax on rendering the table, styling certain elements, and also intially explaining certain lines the starter program. This sprint was and is super confusing. All of the logic, however, and design was done by us. ChatGPT acted as an "interpretor" for typescript and react.

# Github

https://github.com/cs0320-f24/mock-rstodoln-mrgrant.git
