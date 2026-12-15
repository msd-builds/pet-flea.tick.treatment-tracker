# Flea & Tick Treatment Tracker
A personal pet management tool for pet sitters managing care for multiple pets.  Shows a summary of pets due for their flea and tick treatment, and a section with individual pet cards. It is a prototype pet-care tracking application that helps pet owners and caregivers identify animals due for flea and tick treatment, review medication intervals, and recognize treatment exemptions.  

## The Problem
This tool provides a summary report of the pets, dogs and cats, who are due for their flea and tick treatment and an exemption rule if a pet cannot use any treatment.  It produces the total number of pets due, broken down into dogs and cats, and individual pet cards with their details for medicine used. The summary is determined by determining number of days since last treatment date, comparing to the duration of the medicine, and calculating if the pet is due. 

## How to run it

You need nothing installed.

1. Open the [live page](https://msd-builds.github.io/pet-flea.tick.treatment-tracker)
2. You will see the Treatment Summary of Pets Due for their flea and tick treatment.  With the breakdown of how many are dogs and cats needing treatment.  Following the summary the individual pets with their information card are provided.

Or click "Code", then "Download ZIP", unzip the folder, and open `index.html` in your browser.

## What it looks like when it works

```
Flea & Tick Treatment Tracker
Keeping pets healthy and protected.

Treatment Summary
7
Pets Due

3
Dogs Needing Treatment

4
Cats Needing Treatment

Pets Needing Treatment
DeeDee
Cat

11 year(s) old

Medication: WhiskerShield Topical


```

## How I built it

- Written in JavaScript, HTML and CSS, first as a pen on CodePen, then kept here and published with GitHub Pages.
- The data is invented. And is not a recommendation or medical guidance from a veterinarian on treatment of your own pets.
- I decided to list the specific attributes for each pet on their cards to make it easy to see the treatment name and duration, age of pet, for the purposes of purchasing their next dose.
- AI use - I asked for hints to remove duplicated logic in function for filtering pets and the filter 
function treatment due.  I removed the duplicated logic myself by changing treatment filter to reuse existing function.  
Asked for a review of my spacing and indentation of code for readability. I located areas and made changes by deleting extra space between rows and a correction to indentation.
Asked for issues that could arise based on my idea of treatment interval. Greater than vs greater than or equal to.  Mine are set at fictional duration periods for fictional flea/tick meds.  Meaning that the day to consider administering next dose should be greater than (never equal to) treatment interval.  AI suggested that this is a business decision, a real- world treatment rule idea, but my use for tracking pets is fictional and does not provide veterinarian advice.  Rejected any changes to the interval since data is invented.
I asked for a developer viewpoint of my comments in code.  I used the hint, looked for comments that were obvious to the reader in the code.  I removed any comments that were obvious by the code’s descriptors.
Asked for help understanding how to replace manually entered treatment-day counts with automatic date calculations. AI guided me through creating a JavaScript function using the Date object, connecting that function to my existing treatment-due logic, updating sorting, and changing the console and pet-card displays.  I entered the changes into my own program, tested the results, and worked through display and formatting issues with AI guidance. 


## What I would change next

- With more time, I would include the pet's weight since most flea/tick treatments may change dosage requirements based on weight.  I would provide a form to add new pets to the list and a method for removing pets, with a method to store pet cards of any who were deceased.

## Files

- `index.html`: the page, which loads `style.css` and `script.js`
- `style.css`: [what it styles]
- `script.js`: [what it holds and does]
- `plan.md`: my capstone plan from the course
