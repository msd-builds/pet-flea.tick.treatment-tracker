# Capstone plan:  pet flea/tick treatment tracker

Problem:  tell me which pets are due for flea/tick treatment each month, any exceeding their specific treatment med duration, do not include exempt pets, list longest first.

Inputs:  a list of every pet, each with name (text), age (number), species (text), days ago treatment (number), flea/tick medication name (text), flea/tick treatment duration (number), exempt (boolean).

Steps:  1. Keep the pets who are not exempt and have not gone longer than their medicine’s duration.  2. Sort by longest time since last treatment goes first.  3. Print one line per pet.  4.  And then the count of how many pets are due. 5. Count of dogs, count of cats.

Outputs:  Pets needing treatment this month, one line per pet, total count “Total Pets needing attention:  7”, count of dogs “Dogs needing treatment:  3”, “count of cats “Cats needing treatment:  4”.  
