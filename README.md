# **CSCI0320 : Sprint 3.1 / 3.2**

**Rowe Stodolnic : rstodoln** \
**Malcolm Grant : mrgrant** \
**Repository:** [GitHub](https://github.com/cs0320-f24/mock-rstodoln-mrgrant.git) \
**Time Estimation:** 35 hours / person (both sprints)

**Collaborators:** \
OpenAI. (2024). ChatGPT (9OCT2024 version) (Large language model). https://chat.openai.com/chat/ \
Use : We worked together as a team and used ChatGPT extensively to help produce syntax in the new language. Given we don't know how any of the languages worked, we asked it for the syntax on rendering the table, styling certain elements, and also intially explaining certain lines the starter program. This sprint was and is super confusing. All of the logic, however, and design was done by us. ChatGPT acted as an "interpretor" for typescript and react.

## Project Details

Our project is split into a header and body. \
The header contains a title and a login button whose current state allows the body of the program to appear. It will change into a sign out button after logging in.

The body contains a div for displaying the data, and a bottom part for selecting datasets. The data display is dependent on a useState which is changed by a dropdown menu and "Load" button in the bottom part. Only one dataset may be displayed at a time.

## Design Choices

Our internal design stayed pretty much consistent with the gear up. We thought it was logical and was organized nicely. We did change the name of SelectHistory to LoadData as that made more sense. Our design choices therefore were all stylistic. We thought the header looked better with the button to the right and the title to the left. We styled our table, and also made it so the button and dropdown on the bottom did not extend past the bottom of the screen.

## Errors/Bugs

Only bug that can be found is when switching datasets while a bar chart is already loaded. Occasionally the Y axis does not recognize the new dataset's column even if it is the same column header. This can be fixed however by reselecting the desired Y column which reloads the bar chart properly. What specifically causes this bug is if a header value from one dataset does not exist in the dataset you are switching into. This will cause our messages saying data cannot be displayed to show.

## Tests

We tested extensively using playwright codegen. All buttons were pressed in all orders, and our testing suite reflects that. We encountered no errors testing. Testing for 3.1 and 3.2 were done similarly, with the inclusion of 3.2 functionality but tested in the same way as 3.1 with PlayWright

## How to

Press the buttons! You must login before accessing the data, and make sure to press "Submit" to make the data change to your desired dataset, otherwise the software is very intuitive.
