# Flea & Tick Treatment Tracker
Shows a report for pets needing their flea and tick treatment. It is for any pet owner who struggles to keep track of treatments because of numerous pets and different medicines used.

## The Problem
This tool provides a summary report of the pets, dogs and cats, who are due for their flea and tick treatment and an exemption rule if a pet cannot use treatment.  It produces the total number of pets due, broken down into dogs and cats, and individual pet cards with their details for medicine used.  

## How to run it

You need nothing installed.

1. Open the [live page]([your live address, which you add after turning on GitHub Pages]).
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

Treatment Duration: 30

240 days since treatment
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


## What I would change next

- With more time, I would include the pet's weight since most flea/tick treatments may change dosage requirements based on weight.  I would add a toggle button to view all of the pets' individual cards, and toggle button back to just those needing treatment.  Also, I would provide a form to add new pets to the list and a method for storing cards of any who were deceased since last report.

## Files

- `index.html`: the page, which loads `style.css` and `script.js`
- `style.css`: [what it styles]
- `script.js`: [what it holds and does]
- `plan.md`: my capstone plan from the course

## How to run it

1. Open the [live page](https://your-username.github.io/job-tracker/).
2. Read the report under "Treatment Summary".

- The rules are in `script.js`.
- The data is invented.
