# JS-Assignment
## CSE 106 - Fundamentals of Web Design
## Assignment 4
**Name:** Pushpesh Kumar Saini  
**Subject:** CSE 106 - Fundamentals of Web Design

---

## Question 1 - Digit Gatekeeper
**Approach:**  
Loop through all numbers from L to R. For each number check 4 conditions - divisible by K, digit sum is prime, no zero digit. Used helper functions for isPrime, digitSum and hasZero.  
**Complexity:** O(R - L) roughly, with O(log n) for digit operations.

---

## Question 2 - Roll-Seed Lock
**Approach:**  
Simple loop running exactly 3 times. Apply even/odd rule each time. After 3 steps check if result is 3 digits and middle digit matches seed.  
**Complexity:** O(1) - fixed 3 iterations.

---

## Question 3 - Mirror Corridor
**Approach:**  
Start from X = 0 and keep checking N+X. If it's a palindrome and divisible by K, print X and stop. If X goes above 100000 print -1.  
**Complexity:** O(100000) worst case.

---

## Question 4 - Fare Calculator
**Approach:**  
Just followed all the steps one by one as given in the problem. Computed fare step by step: base fare → late fee → distance surcharge → seed adjustment → round up to multiple of 5.  
**Complexity:** O(1) - just math operations.

---

## Question 5 - Skipping Numbers
**Approach:**  
Keep a running sum. For each m starting from 1, add it to sum only if it's not divisible by (seed+2). Stop when sum >= N.  
**Complexity:** O(m) where m is the answer.

---

## Question 6 - Contest Score Judge
**Approach:**  
Calculate score using formula. Then apply rules in order - set to 0 if negative, subtract 10 if total questions > 50. Finally check PASS or FAIL.  
**Complexity:** O(1) - just conditions and math.
