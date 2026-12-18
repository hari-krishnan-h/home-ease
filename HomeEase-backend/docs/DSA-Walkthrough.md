# HomeEase DSA walkthrough

Open **Admin → DSA Lab** in the React app. The page calls `GET /api/dsa/showcase`, which runs examples with the service request IDs and service categories currently stored in HomeEase. If there are no bookings yet, the API uses sample request IDs so the examples still run.

## What the examples show

| Topic | HomeEase example | Complexity to explain |
|---|---|---|
| Linear search | Find a request ID in an unsorted list | O(n) time, O(1) extra space |
| Binary search | Find a request ID in a sorted list | O(log n) time, O(1) extra space; the input must be sorted |
| Merge sort | Sort request IDs by dividing and merging ranges | O(n log n) time, O(n) extra space |
| Quicksort | Sort request IDs around a pivot | O(n log n) average time, O(n²) worst time |
| Hashing | Map each service category to its request IDs with `HashMap` | O(1) average lookup; worst case can be O(n) |
| Singly linked list | Keep a service-history sequence and search for an ID | O(1) append when a tail is kept; O(n) search |
| Stack | Push status changes and pop the most recent one | O(1) push and pop |
| Queue | Process pending requests in arrival order with `ArrayDeque` | O(1) amortized offer and poll |
| Binary search tree | Store service-category names and return an in-order traversal | O(h) insertion/search; balanced average O(log n), worst O(n) |
| Recursion | Compute tree height and recursively search the tree | O(n) time, O(h) call-stack space |

## Viva prompts

- Why must binary-search input be sorted?
- What extra memory does merge sort use, and why can quicksort use less?
- Why is a `HashMap` useful for category-to-request lookups?
- How does a linked list differ from an array when inserting at the end?
- Give an example where LIFO (stack) and FIFO (queue) fit different workflows.
- What makes a binary search tree unbalanced, and how does that change its complexity?
- How does recursion stop, and what is the base case for tree height/search?

The showcase is an educational backend module. It does not replace the database or the regular booking services.
