# Merged Three presorted integer collections
two collection is sorted as ascending and the another one is sorted by descending

# Requirements
- Node.js 22.10 or newer
- npm

# How to install and run
```bash
npm install 
npm test
npm start
```
`npm install`installs the dependencies, `npm test` runs the unit tests, and `npm start`runs the program.

# Idea
We compare the first elements of the first two collections with the last element of the third collection. At each step, we add the smallest value to the result and move the index of the collection it came from.

For example, let collection_1 = [1, 6, 9, 15], collection_2 = [2, 4, 5, 6], and collection_3 = [10, 7, 5, 4]. The indices i and j start at 0, while k starts at 3. First, we compare 1, 2, and 4. We add 1 to the result and increase i by 1. Next, we compare 6, 2, and 4. We add 2 and increase j by 1. We continue until all elements from all three collections have been added.

# Time complexity
The time complexity is O(n + m + k), where n, m, and k are the sizes of the three collections.