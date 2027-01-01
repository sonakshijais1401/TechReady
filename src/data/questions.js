const questions = [

  // DSA
  {
    subject: "DSA",
    difficulty: "Easy",
    question: "What is recursion?"
  },
  {
    subject: "DSA",
    difficulty: "Easy",
    question: "What is an array?"
  },
  {
    subject: "DSA",
    difficulty: "Easy",
    question: "Difference between stack and queue?"
  },
  {
    subject: "DSA",
    difficulty: "Medium",
    question: "Explain binary search algorithm."
  },
  {
    subject: "DSA",
    difficulty: "Medium",
    question: "What is a linked list?"
  },
  {
    subject: "DSA",
    difficulty: "Medium",
    question: "Explain merge sort."
  },
  {
    subject: "DSA",
    difficulty: "Hard",
    question: "Explain dynamic programming."
  },
  {
    subject: "DSA",
    difficulty: "Hard",
    question: "What is AVL Tree?"
  },
  {
    subject: "DSA",
    difficulty: "Hard",
    question: "Explain Dijkstra Algorithm."
  },
  {
    subject: "DSA",
    difficulty: "Hard",
    question: "Explain Dijkstra Algorithm."
},

  // DSA - Searching and Sorting

  {
    subject: "DSA",
    difficulty: "Easy",
    question: "What is linear search and how does it work?"
  },
  {
    subject: "DSA",
    difficulty: "Easy",
    question: "What is binary search and what is its time complexity?"
  },
  {
    subject: "DSA",
    difficulty: "Easy",
    question: "What is bubble sort?"
  },
  {
    subject: "DSA",
    difficulty: "Easy",
    question: "Explain selection sort with an example."
  },
  {
    subject: "DSA",
    difficulty: "Easy",
    question: "Explain insertion sort with an example."
  },
  {
    subject: "DSA",
    difficulty: "Medium",
    question: "What is merge sort and how does it work?"
  },
  {
    subject: "DSA",
    difficulty: "Medium",
    question: "Explain quick sort and its partitioning process."
  },
  {
    subject: "DSA",
    difficulty: "Medium",
    question: "What is the difference between stable and unstable sorting algorithms?"
  },
  {
    subject: "DSA",
    difficulty: "Medium",
    question: "What is the difference between internal and external sorting?"
  },
  {
    subject: "DSA",
    difficulty: "Medium",
    question: "How do you perform binary search on a rotated sorted array?"
  },
  {
    subject: "DSA",
    difficulty: "Medium",
    question: "How do you find the first and last occurrence of an element in a sorted array?"
  },
  {
    subject: "DSA",
    difficulty: "Medium",
    question: "How do you find the square root of a number using binary search?"
  },
  {
    subject: "DSA",
    difficulty: "Medium",
    question: "How do you search for an element in a 2D sorted matrix?"
  },
  {
    subject: "DSA",
    difficulty: "Medium",
    question: "What is the time and space complexity of merge sort and quick sort?"
  },
  {
    subject: "DSA",
    difficulty: "Hard",
    question: "How do you find the median of two sorted arrays using binary search?"
  },
  {
    subject: "DSA",
    difficulty: "Hard",
    question: "How do you find the Kth smallest element in two sorted arrays?"
  },
  {
    subject: "DSA",
    difficulty: "Hard",
    question: "How do you search in a nearly sorted array?"
  },
  {
    subject: "DSA",
    difficulty: "Hard",
    question: "How do you allocate books among students using binary search on the answer?"
  },
  {
    subject: "DSA",
    difficulty: "Hard",
    question: "How do you find the minimum capacity required to ship packages within D days?"
  },
  {
    subject: "DSA",
    difficulty: "Hard",
    question: "How do you find the Kth largest element in an unsorted array?"
  },
 
  // DSA - Hashing

  {
    subject: "DSA",
    difficulty: "Easy",
    question: "What is hashing in data structures?"
  },
  {
    subject: "DSA",
    difficulty: "Easy",
    question: "What is a hash function and how does it work?"
  },
  {
    subject: "DSA",
    difficulty: "Medium",
    question: "What is a hash collision and how can it be resolved?"
  },
  {
    subject: "DSA",
    difficulty: "Medium",
    question: "What is the difference between unordered_map and map in C++?"
  },
  {
    subject: "DSA",
    difficulty: "Medium",
    question: "How do you find the frequency of elements in an array using hashing?"
  },
  {
    subject: "DSA",
    difficulty: "Medium",
    question: "How do you find the longest subarray with sum K using prefix sum and hashing?"
  },

  // DSA - Two Pointers

  {
    subject: "DSA",
    difficulty: "Easy",
    question: "What is the two-pointer technique?"
  },
  {
    subject: "DSA",
    difficulty: "Easy",
    question: "How do you check whether a string is a palindrome using two pointers?"
  },
  {
    subject: "DSA",
    difficulty: "Medium",
    question: "How do you find a pair with a given sum in a sorted array using two pointers?"
  },
  {
    subject: "DSA",
    difficulty: "Medium",
    question: "How do you remove duplicates from a sorted array using two pointers?"
  },
  {
    subject: "DSA",
    difficulty: "Medium",
    question: "How do you solve the Container With Most Water problem?"
  },
  {
    subject: "DSA",
    difficulty: "Hard",
    question: "How do you solve the 3Sum problem using the two-pointer technique?"
  },

  // DSA - Sliding Window

  {
    subject: "DSA",
    difficulty: "Easy",
    question: "What is the sliding window technique?"
  },
  {
    subject: "DSA",
    difficulty: "Medium",
    question: "How do you find the maximum sum of a subarray of size K?"
  },
  {
    subject: "DSA",
    difficulty: "Medium",
    question: "How do you find the longest substring without repeating characters?"
  },
  {
    subject: "DSA",
    difficulty: "Medium",
    question: "How do you find the maximum number of vowels in a substring of length K?"
  },
  {
    subject: "DSA",
    difficulty: "Medium",
    question: "How do you find the minimum size subarray with sum greater than or equal to a target?"
  },
  {
    subject: "DSA",
    difficulty: "Hard",
    question: "How do you find the minimum window substring containing all characters of another string?"
  },
  {
    subject: "DSA",
    difficulty: "Hard",
    question: "How do you find the longest repeating character replacement substring?"
  },
  {
    subject: "DSA",
    difficulty: "Hard",
    question: "How do you count the number of subarrays with exactly K distinct elements?"
  },

  // DSA - Linked Lists

  {
    subject: "DSA",
    difficulty: "Easy",
    question: "What is a linked list and how is it different from an array?"
  },
  {
    subject: "DSA",
    difficulty: "Easy",
    question: "What are the different types of linked lists?"
  },
  {
    subject: "DSA",
    difficulty: "Easy",
    question: "How do you insert a node at the beginning of a linked list?"
  },
  {
    subject: "DSA",
    difficulty: "Medium",
    question: "How do you reverse a singly linked list?"
  },
  {
    subject: "DSA",
    difficulty: "Medium",
    question: "How do you detect a cycle in a linked list?"
  },
  {
    subject: "DSA",
    difficulty: "Medium",
    question: "How do you find the middle node of a linked list?"
  },
  {
    subject: "DSA",
    difficulty: "Medium",
    question: "How do you merge two sorted linked lists?"
  },
  {
    subject: "DSA",
    difficulty: "Medium",
    question: "How do you remove the Nth node from the end of a linked list?"
  },
  {
    subject: "DSA",
    difficulty: "Hard",
    question: "How do you find the starting point of a cycle in a linked list?"
  },

  // DSA - Stacks

  {
    subject: "DSA",
    difficulty: "Easy",
    question: "What is a stack and what are its basic operations?"
  },
  {
    subject: "DSA",
    difficulty: "Easy",
    question: "What is stack overflow and stack underflow?"
  },
  {
    subject: "DSA",
    difficulty: "Medium",
    question: "How do you implement a stack using an array?"
  },
  {
    subject: "DSA",
    difficulty: "Medium",
    question: "How do you implement a stack using a linked list?"
  },
  {
    subject: "DSA",
    difficulty: "Medium",
    question: "How do you check for balanced parentheses using a stack?"
  },
  {
    subject: "DSA",
    difficulty: "Medium",
    question: "How do you find the next greater element using a stack?"
  },
  {
    subject: "DSA",
    difficulty: "Hard",
    question: "How do you design a Min Stack with constant-time minimum retrieval?"
  },
  {
    subject: "DSA",
    difficulty: "Hard",
    question: "How do you find the largest rectangle in a histogram?"
  },

  // DSA - Queues

  {
    subject: "DSA",
    difficulty: "Easy",
    question: "What is a queue and what are its basic operations?"
  },
  {
    subject: "DSA",
    difficulty: "Easy",
    question: "What is a circular queue?"
  },
  {
    subject: "DSA",
    difficulty: "Medium",
    question: "What is the difference between a stack and a queue?"
  },
  {
    subject: "DSA",
    difficulty: "Medium",
    question: "How do you implement a queue using two stacks?"
  },
  {
    subject: "DSA",
    difficulty: "Medium",
    question: "How do you implement a stack using two queues?"
  },
  {
    subject: "DSA",
    difficulty: "Medium",
    question: "What is a deque and where is it used?"
  },
  {
    subject: "DSA",
    difficulty: "Hard",
    question: "How do you find the maximum element in every sliding window using a deque?"
  },
  {
    subject: "DSA",
    difficulty: "Hard",
    question: "How do you design an LRU Cache using a hash map and doubly linked list?"
  },

  // DSA - Recursion

  {
    subject: "DSA",
    difficulty: "Easy",
    question: "What is recursion and how does it work?"
  },
  {
    subject: "DSA",
    difficulty: "Easy",
    question: "What is the base condition in recursion?"
  },
  {
    subject: "DSA",
    difficulty: "Medium",
    question: "How do you calculate the factorial of a number using recursion?"
  },
  {
    subject: "DSA",
    difficulty: "Medium",
    question: "How do you generate the Fibonacci series using recursion?"
  },
  {
    subject: "DSA",
    difficulty: "Medium",
    question: "What is the difference between recursion and iteration?"
  },

  // DSA - Backtracking

  {
    subject: "DSA",
    difficulty: "Medium",
    question: "What is backtracking and how is it different from recursion?"
  },
  {
    subject: "DSA",
    difficulty: "Medium",
    question: "How do you solve the N-Queens problem using backtracking?"
  },
  {
    subject: "DSA",
    difficulty: "Hard",
    question: "How do you generate all permutations of an array using backtracking?"
  },
  {
    subject: "DSA",
    difficulty: "Hard",
    question: "How do you solve the Sudoku Solver problem using backtracking?"
  },
  {
    subject: "DSA",
    difficulty: "Hard",
    question: "How do you solve the Rat in a Maze problem using backtracking?"
  },

  // DSA - Binary Trees and BST

  {
    subject: "DSA",
    difficulty: "Easy",
    question: "What is a binary tree?"
  },
  {
    subject: "DSA",
    difficulty: "Easy",
    question: "What are preorder, inorder and postorder traversals?"
  },
  {
    subject: "DSA",
    difficulty: "Medium",
    question: "How do you perform level order traversal of a binary tree?"
  },
  {
    subject: "DSA",
    difficulty: "Medium",
    question: "How do you calculate the height of a binary tree?"
  },
  {
    subject: "DSA",
    difficulty: "Medium",
    question: "How do you check whether two binary trees are identical?"
  },
  {
    subject: "DSA",
    difficulty: "Medium",
    question: "What is a Binary Search Tree and what are its properties?"
  },
  {
    subject: "DSA",
    difficulty: "Medium",
    question: "How do you search for an element in a Binary Search Tree?"
  },
  {
    subject: "DSA",
    difficulty: "Hard",
    question: "How do you find the lowest common ancestor of two nodes in a binary tree?"
  },
  {
    subject: "DSA",
    difficulty: "Hard",
    question: "How do you check whether a binary tree is height-balanced?"
  },
  {
    subject: "DSA",
    difficulty: "Hard",
    question: "How do you construct a binary tree from its inorder and preorder traversals?"
  },

  // DSA - Heaps and Priority Queues

  {
    subject: "DSA",
    difficulty: "Easy",
    question: "What is a heap data structure?"
  },
  {
    subject: "DSA",
    difficulty: "Medium",
    question: "What is the difference between a min heap and a max heap?"
  },
  {
    subject: "DSA",
    difficulty: "Medium",
    question: "How do you find the K largest elements in an array using a heap?"
  },
  {
    subject: "DSA",
    difficulty: "Hard",
    question: "How do you find the median from a data stream using two heaps?"
  },
  {
    subject: "DSA",
    difficulty: "Hard",
    question: "How do you merge K sorted linked lists using a priority queue?"

  },

  // DSA - Graphs

  {
    subject: "DSA",
    difficulty: "Easy",
    question: "What is a graph and what are its different types?"
  },
  {
    subject: "DSA",
    difficulty: "Easy",
    question: "What is the difference between BFS and DFS?"
  },
  {
    subject: "DSA",
    difficulty: "Medium",
    question: "How do you represent a graph using an adjacency list and adjacency matrix?"
  },
  {
    subject: "DSA",
    difficulty: "Medium",
    question: "How do you detect a cycle in an undirected graph?"
  },
  {
    subject: "DSA",
    difficulty: "Medium",
    question: "How do you perform topological sorting using DFS or Kahn's Algorithm?"
  },
  {
    subject: "DSA",
    difficulty: "Medium",
    question: "How do you find the shortest path in an unweighted graph?"
  },
  {
    subject: "DSA",
    difficulty: "Hard",
    question: "How does Dijkstra's shortest path algorithm work?"
  },
  {
    subject: "DSA",
    difficulty: "Hard",
    question: "What are Prim's and Kruskal's algorithms for finding a minimum spanning tree?"

  },

  // DSA - Greedy Algorithms

  {
    subject: "DSA",
    difficulty: "Easy",
    question: "What is a greedy algorithm and when can it be used?"
  },
  {
    subject: "DSA",
    difficulty: "Medium",
    question: "How do you solve the activity selection problem using a greedy approach?"
  },
  {
    subject: "DSA",
    difficulty: "Medium",
    question: "How do you solve the fractional knapsack problem?"
  },
  {
    subject: "DSA",
    difficulty: "Hard",
    question: "How do you solve the job sequencing with deadlines problem?"
  },
  {
    subject: "DSA",
    difficulty: "Hard",
    question: "How do you find the minimum number of platforms required for a railway station?"

  },

  // DSA - Dynamic Programming

  {
    subject: "DSA",
    difficulty: "Easy",
    question: "What is dynamic programming and what are its two main approaches?"
  },
  {
    subject: "DSA",
    difficulty: "Medium",
    question: "What is the difference between memoization and tabulation?"
  },
  {
    subject: "DSA",
    difficulty: "Medium",
    question: "How do you solve the climbing stairs problem using dynamic programming?"
  },
  {
    subject: "DSA",
    difficulty: "Medium",
    question: "How do you solve the 0/1 knapsack problem using dynamic programming?"
  },
  {
    subject: "DSA",
    difficulty: "Medium",
    question: "How do you find the longest common subsequence of two strings?"
  },
  {
    subject: "DSA",
    difficulty: "Hard",
    question: "How do you find the longest increasing subsequence using dynamic programming?"
  },
  {
    subject: "DSA",
    difficulty: "Hard",
    question: "How do you solve the coin change problem using dynamic programming?"
  },
  {
    subject: "DSA",
    difficulty: "Hard",
    question: "How do you solve the matrix chain multiplication problem using dynamic programming?"
  },
  {
    subject: "DSA",
    difficulty: "Hard",
    question: "How do you solve the edit distance problem using dynamic programming?"
  },

  // Additional DSA Questions - 28 questions

  // Arrays and Strings
  {
    subject: "DSA",
    difficulty: "Easy",
    question: "How do you find the largest and smallest elements in an array?"
  },
  {
    subject: "DSA",
    difficulty: "Easy",
    question: "How do you reverse an array in place?"
  },
  {
    subject: "DSA",
    difficulty: "Easy",
    question: "How do you move all zeros to the end of an array?"
  },
  {
    subject: "DSA",
    difficulty: "Medium",
    question: "How do you find the maximum subarray sum using Kadane's algorithm?"
  },
  {
    subject: "DSA",
    difficulty: "Medium",
    question: "How do you rotate an array by K positions?"
  },
  {
    subject: "DSA",
    difficulty: "Medium",
    question: "How do you find the majority element in an array?"
  },
  {
    subject: "DSA",
    difficulty: "Hard",
    question: "How do you solve the Trapping Rain Water problem?"
  },

  // Linked Lists and Trees
  {
    subject: "DSA",
    difficulty: "Easy",
    question: "How do you count the number of nodes in a linked list?"
  },
  {
    subject: "DSA",
    difficulty: "Medium",
    question: "How do you find the intersection point of two linked lists?"
  },
  {
    subject: "DSA",
    difficulty: "Medium",
    question: "How do you flatten a multilevel linked list?"
  },
  {
    subject: "DSA",
    difficulty: "Medium",
    question: "How do you find the diameter of a binary tree?"
  },
  {
    subject: "DSA",
    difficulty: "Hard",
    question: "How do you serialize and deserialize a binary tree?"
  },
  {
    subject: "DSA",
    difficulty: "Hard",
    question: "How do you find the maximum path sum in a binary tree?"
  },

  // Stacks and Queues
  {
    subject: "DSA",
    difficulty: "Easy",
    question: "How do you reverse a string using a stack?"
  },
  {
    subject: "DSA",
    difficulty: "Medium",
    question: "How do you implement a queue using a circular array?"
  },
  {
    subject: "DSA",
    difficulty: "Medium",
    question: "How do you evaluate a postfix expression using a stack?"
  },

  // Graphs
  {
    subject: "DSA",
    difficulty: "Easy",
    question: "What is a connected component in a graph?"
  },
  {
    subject: "DSA",
    difficulty: "Medium",
    question: "How do you detect a cycle in a directed graph?"
  },
  {
    subject: "DSA",
    difficulty: "Medium",
    question: "How do you find the number of connected components using DFS?"
  },
  {
    subject: "DSA",
    difficulty: "Hard",
    question: "How do you find strongly connected components in a directed graph?"
  },

  // Dynamic Programming
  {
    subject: "DSA",
    difficulty: "Easy",
    question: "How do you solve the minimum cost climbing stairs problem?"
  },
  {
    subject: "DSA",
    difficulty: "Medium",
    question: "How do you solve the house robber problem using dynamic programming?"
  },
  {
    subject: "DSA",
    difficulty: "Medium",
    question: "How do you solve the unique paths problem in a grid?"
  },
  {
    subject: "DSA",
    difficulty: "Medium",
    question: "How do you find the minimum path sum in a grid?"
  },
  {
    subject: "DSA",
    difficulty: "Hard",
    question: "How do you solve the longest palindromic subsequence problem?"
  },

  // Searching, Sorting and Greedy
  {
    subject: "DSA",
    difficulty: "Medium",
    question: "How do you find the peak element in an array using binary search?"
  },
  {
    subject: "DSA",
    difficulty: "Medium",
    question: "How do you solve the gas station circular tour problem?"
  },
  {
    subject: "DSA",
    difficulty: "Hard",
    question: "How do you solve the merge intervals problem?"
  },



  // OS
  {
    subject: "OS",
    difficulty: "Easy",
    question: "What is an operating system?"
  },
  {
    subject: "OS",
    difficulty: "Easy",
    question: "What is a process?"
  },
  {
    subject: "OS",
    difficulty: "Easy",
    question: "Difference between process and thread?"
  },
  {
    subject: "OS",
    difficulty: "Medium",
    question: "Explain CPU scheduling."
  },
  {
    subject: "OS",
    difficulty: "Medium",
    question: "What is deadlock?"
  },
  {
    subject: "OS",
    difficulty: "Medium",
    question: "Explain paging in OS."
  },
  {
    subject: "OS",
    difficulty: "Hard",
    question: "Explain Banker's Algorithm."
  },
  {
    subject: "OS",
    difficulty: "Hard",
    question: "What is virtual memory?"
  },
  {
    subject: "OS",
    difficulty: "Hard",
    question: "Explain starvation and aging."
  },

  // OS - Additional Questions (Batch 1)

  // Operating System Fundamentals
  {
    subject: "OS",
    difficulty: "Easy",
    question: "What are the main functions of an operating system?"
  },
  {
    subject: "OS",
    difficulty: "Easy",
    question: "What are the different types of operating systems?"
  },
  {
    subject: "OS",
    difficulty: "Easy",
    question: "What is the difference between a 32-bit and 64-bit operating system?"
  },
  {
    subject: "OS",
    difficulty: "Easy",
    question: "What is a kernel in an operating system?"
  },
  {
    subject: "OS",
    difficulty: "Medium",
    question: "What is the difference between monolithic and microkernel architecture?"
  },
  {
    subject: "OS",
    difficulty: "Medium",
    question: "What are system calls and why are they required?"
  },

  // Processes and Threads
  {
    subject: "OS",
    difficulty: "Easy",
    question: "What are the different states of a process?"
  },
  {
    subject: "OS",
    difficulty: "Easy",
    question: "What is a Process Control Block (PCB)?"
  },
  {
    subject: "OS",
    difficulty: "Easy",
    question: "What is a context switch?"
  },
  {
    subject: "OS",
    difficulty: "Medium",
    question: "What is the difference between a user-level thread and a kernel-level thread?"
  },
  {
    subject: "OS",
    difficulty: "Medium",
    question: "What are the advantages of multithreading?"
  },
  {
    subject: "OS",
    difficulty: "Medium",
    question: "What is the difference between multiprocessing and multithreading?"
  },
  {
    subject: "OS",
    difficulty: "Hard",
    question: "What are the different multithreading models used by operating systems?"
  },

  // CPU Scheduling
  {
    subject: "OS",
    difficulty: "Easy",
    question: "What is CPU scheduling and why is it needed?"
  },
  {
    subject: "OS",
    difficulty: "Easy",
    question: "What is the difference between preemptive and non-preemptive scheduling?"
  },
  {
    subject: "OS",
    difficulty: "Medium",
    question: "Explain First Come First Serve (FCFS) scheduling."
  },
  {
    subject: "OS",
    difficulty: "Medium",
    question: "Explain Shortest Job First (SJF) scheduling."
  },
  {
    subject: "OS",
    difficulty: "Medium",
    question: "Explain Round Robin CPU scheduling with an example."
  },
  {
    subject: "OS",
    difficulty: "Medium",
    question: "What is Priority Scheduling?"
  },
  {
    subject: "OS",
    difficulty: "Hard",
    question: "What is the difference between SJF and Shortest Remaining Time First (SRTF)?"
  },
  {
    subject: "OS",
    difficulty: "Hard",
    question: "How do you calculate waiting time and turnaround time in CPU scheduling?"
  },

  // Process Synchronization
  {
    subject: "OS",
    difficulty: "Easy",
    question: "What is process synchronization?"
  },
  {
    subject: "OS",
    difficulty: "Easy",
    question: "What is a critical section?"
  },
  {
    subject: "OS",
    difficulty: "Medium",
    question: "What is a race condition in operating systems?"
  },
  {
    subject: "OS",
    difficulty: "Medium",
    question: "What is a mutex lock?"
  },
  {
    subject: "OS",
    difficulty: "Medium",
    question: "What is a semaphore and what are its types?"
  },
  {
    subject: "OS",
    difficulty: "Medium",
    question: "What is the difference between a mutex and a semaphore?"
  },
  {
    subject: "OS",
    difficulty: "Hard",
    question: "What is the producer-consumer problem and how can it be solved?"
  },
  {
    subject: "OS",
    difficulty: "Hard",
    question: "What is the readers-writers problem in operating systems?"
  },
  {
    subject: "OS",
    difficulty: "Hard",
    question: "What is the dining philosophers problem?"
  },

  // OS - Additional Questions (Batch 2)

  // Deadlocks
  {
    subject: "OS",
    difficulty: "Easy",
    question: "What is a deadlock in an operating system?"
  },
  {
    subject: "OS",
    difficulty: "Medium",
    question: "What are the four necessary conditions for deadlock?"
  },
  {
    subject: "OS",
    difficulty: "Medium",
    question: "What is the difference between deadlock prevention and deadlock avoidance?"
  },
  {
    subject: "OS",
    difficulty: "Medium",
    question: "What is a safe state and unsafe state in deadlock handling?"
  },
  {
    subject: "OS",
    difficulty: "Hard",
    question: "How does the Banker's algorithm detect whether a system is in a safe state?"
  },
  {
    subject: "OS",
    difficulty: "Hard",
    question: "What is deadlock detection and recovery?"
  },

  // Memory Management
  {
    subject: "OS",
    difficulty: "Easy",
    question: "What is memory management in an operating system?"
  },
  {
    subject: "OS",
    difficulty: "Easy",
    question: "What is the difference between logical and physical addresses?"
  },
  {
    subject: "OS",
    difficulty: "Medium",
    question: "What is contiguous memory allocation?"
  },
  {
    subject: "OS",
    difficulty: "Medium",
    question: "What is fragmentation and what are its types?"
  },
  {
    subject: "OS",
    difficulty: "Medium",
    question: "What is the difference between paging and segmentation?"
  },
  {
    subject: "OS",
    difficulty: "Hard",
    question: "What is a page table and how does it work?"
  },
  {
    subject: "OS",
    difficulty: "Hard",
    question: "What is a Translation Lookaside Buffer (TLB)?"
  },
  {
    subject: "OS",
    difficulty: "Hard",
    question: "What is demand paging?"
  },

  // Virtual Memory
  {
    subject: "OS",
    difficulty: "Easy",
    question: "What is a page fault?"
  },
  {
    subject: "OS",
    difficulty: "Medium",
    question: "What is thrashing in an operating system?"
  },
  {
    subject: "OS",
    difficulty: "Medium",
    question: "What is the working set model in virtual memory?"
  },
  {
    subject: "OS",
    difficulty: "Hard",
    question: "Explain the FIFO page replacement algorithm."
  },
  {
    subject: "OS",
    difficulty: "Hard",
    question: "Explain the LRU page replacement algorithm."
  },
  {
    subject: "OS",
    difficulty: "Hard",
    question: "What is Belady's anomaly in page replacement?"
  },

  // File Systems and I/O
  {
    subject: "OS",
    difficulty: "Easy",
    question: "What is a file system?"
  },
  {
    subject: "OS",
    difficulty: "Easy",
    question: "What are file attributes and file operations?"
  },
  {
    subject: "OS",
    difficulty: "Medium",
    question: "What are the different file allocation methods?"
  },
  {
    subject: "OS",
    difficulty: "Medium",
    question: "What is disk scheduling?"
  },
  {
    subject: "OS",
    difficulty: "Medium",
    question: "Explain FCFS and SSTF disk scheduling algorithms."
  },
  {
    subject: "OS",
    difficulty: "Hard",
    question: "Explain SCAN and C-SCAN disk scheduling algorithms."
  },
  {
    subject: "OS",
    difficulty: "Hard",
    question: "What is Direct Memory Access (DMA)?"
  },

  // OS - Additional Questions (Final Batch)

  {
    subject: "OS",
    difficulty: "Easy",
    question: "What is booting in an operating system?"
  },
  {
    subject: "OS",
    difficulty: "Easy",
    question: "What is the difference between cold booting and warm booting?"
  },
  {
    subject: "OS",
    difficulty: "Medium",
    question: "What is inter-process communication (IPC)?"
  },
  {
    subject: "OS",
    difficulty: "Medium",
    question: "What are pipes and message queues in IPC?"
  },
  {
    subject: "OS",
    difficulty: "Medium",
    question: "What is shared memory in operating systems?"
  },
  {
    subject: "OS",
    difficulty: "Hard",
    question: "What is a monitor in process synchronization?"
  },
  {
    subject: "OS",
    difficulty: "Hard",
    question: "What is the difference between internal and external fragmentation?"
  },
  {
    subject: "OS",
    difficulty: "Hard",
    question: "What is the difference between a logical and a physical file system?"
  },
  {
    subject: "OS",
    difficulty: "Hard",
    question: "How does the operating system handle interrupt requests?"
  },



  // DBMS
  {
    subject: "DBMS",
    difficulty: "Easy",
    question: "What is DBMS?"
  },
  {
    subject: "DBMS",
    difficulty: "Easy",
    question: "What is a primary key?"
  },
  {
    subject: "DBMS",
    difficulty: "Easy",
    question: "Difference between DBMS and RDBMS?"
  },
  {
    subject: "DBMS",
    difficulty: "Medium",
    question: "Explain normalization."
  },
  {
    subject: "DBMS",
    difficulty: "Medium",
    question: "What is indexing?"
  },
  {
    subject: "DBMS",
    difficulty: "Medium",
    question: "Explain ACID properties."
  },
  {
    subject: "DBMS",
    difficulty: "Hard",
    question: "What is transaction management?"
  },
  {
    subject: "DBMS",
    difficulty: "Hard",
    question: "Explain deadlock in DBMS."
  },
  {
    subject: "DBMS",
    difficulty: "Hard",
    question: "What is query optimization?"
  },

  // DBMS - Additional Questions (Batch 1)

  // DBMS Fundamentals
  {
    subject: "DBMS",
    difficulty: "Easy",
    question: "What is the difference between a database and a DBMS?"
  },
  {
    subject: "DBMS",
    difficulty: "Easy",
    question: "What are the advantages of using a DBMS?"
  },
  {
    subject: "DBMS",
    difficulty: "Easy",
    question: "What are the different types of database models?"
  },
  {
    subject: "DBMS",
    difficulty: "Easy",
    question: "What is a schema and an instance in DBMS?"
  },
  {
    subject: "DBMS",
    difficulty: "Easy",
    question: "What is data independence in DBMS?"
  },
  {
    subject: "DBMS",
    difficulty: "Medium",
    question: "Explain the three-schema architecture of DBMS."
  },

  // Keys and Constraints
  {
    subject: "DBMS",
    difficulty: "Easy",
    question: "What is a foreign key?"
  },
  {
    subject: "DBMS",
    difficulty: "Easy",
    question: "What is a candidate key?"
  },
  {
    subject: "DBMS",
    difficulty: "Easy",
    question: "What is a super key?"
  },
  {
    subject: "DBMS",
    difficulty: "Medium",
    question: "What is the difference between primary key and unique key?"
  },
  {
    subject: "DBMS",
    difficulty: "Medium",
    question: "What are integrity constraints in DBMS?"
  },
  {
    subject: "DBMS",
    difficulty: "Medium",
    question: "What is referential integrity?"
  },

  // SQL
  {
    subject: "DBMS",
    difficulty: "Easy",
    question: "What is SQL and what are its different command categories?"
  },
  {
    subject: "DBMS",
    difficulty: "Easy",
    question: "What is the difference between DELETE, DROP and TRUNCATE?"
  },
  {
    subject: "DBMS",
    difficulty: "Easy",
    question: "What is the difference between WHERE and HAVING?"
  },
  {
    subject: "DBMS",
    difficulty: "Medium",
    question: "What are SQL joins and what are their different types?"
  },
  {
    subject: "DBMS",
    difficulty: "Medium",
    question: "What is the difference between INNER JOIN and OUTER JOIN?"
  },
  {
    subject: "DBMS",
    difficulty: "Medium",
    question: "What are aggregate functions in SQL?"
  },
  {
    subject: "DBMS",
    difficulty: "Medium",
    question: "What is a subquery in SQL?"
  },
  {
    subject: "DBMS",
    difficulty: "Medium",
    question: "What is the difference between UNION and UNION ALL?"
  },
  {
    subject: "DBMS",
    difficulty: "Hard",
    question: "What are correlated subqueries in SQL?"
  },

  // Normalization
  {
    subject: "DBMS",
    difficulty: "Easy",
    question: "Why is normalization required in a relational database?"
  },
  {
    subject: "DBMS",
    difficulty: "Medium",
    question: "Explain first normal form (1NF) with an example."
  },
  {
    subject: "DBMS",
    difficulty: "Medium",
    question: "Explain second normal form (2NF) with an example."
  },
  {
    subject: "DBMS",
    difficulty: "Medium",
    question: "Explain third normal form (3NF) with an example."
  },
  {
    subject: "DBMS",
    difficulty: "Hard",
    question: "What is Boyce-Codd Normal Form (BCNF)?"
  },
  {
    subject: "DBMS",
    difficulty: "Hard",
    question: "What are functional dependencies in DBMS?"
  },
  {
    subject: "DBMS",
    difficulty: "Hard",
    question: "What are insertion, deletion and update anomalies?"
  },
  {
    subject: "DBMS",
    difficulty: "Medium",
    question: "What is denormalization and when is it used?"
  },
  {
    subject: "DBMS",
    difficulty: "Hard",
    question: "What is lossless decomposition in database normalization?"
  },

  // DBMS - Additional Questions (Batch 2)

  // Transactions and Concurrency
  {
    subject: "DBMS",
    difficulty: "Easy",
    question: "What is a transaction in DBMS?"
  },
  {
    subject: "DBMS",
    difficulty: "Easy",
    question: "What are the ACID properties of a transaction?"
  },
  {
    subject: "DBMS",
    difficulty: "Medium",
    question: "What are the different states of a transaction?"
  },
  {
    subject: "DBMS",
    difficulty: "Medium",
    question: "What is a transaction schedule?"
  },
  {
    subject: "DBMS",
    difficulty: "Medium",
    question: "What is serializability in DBMS?"
  },
  {
    subject: "DBMS",
    difficulty: "Hard",
    question: "What is conflict serializability?"
  },
  {
    subject: "DBMS",
    difficulty: "Hard",
    question: "What is view serializability?"
  },
  {
    subject: "DBMS",
    difficulty: "Medium",
    question: "What is concurrency control in DBMS?"
  },
  {
    subject: "DBMS",
    difficulty: "Medium",
    question: "What is a lock-based concurrency control protocol?"
  },
  {
    subject: "DBMS",
    difficulty: "Medium",
    question: "What is two-phase locking (2PL)?"
  },
  {
    subject: "DBMS",
    difficulty: "Hard",
    question: "What is timestamp-based concurrency control?"
  },
  {
    subject: "DBMS",
    difficulty: "Hard",
    question: "What is a deadlock in transaction management and how can it be handled?"
  },

  // Recovery and Storage
  {
    subject: "DBMS",
    difficulty: "Easy",
    question: "What is database recovery?"
  },
  {
    subject: "DBMS",
    difficulty: "Medium",
    question: "What is log-based recovery in DBMS?"
  },
  {
    subject: "DBMS",
    difficulty: "Medium",
    question: "What are checkpoints in database recovery?"
  },
  {
    subject: "DBMS",
    difficulty: "Hard",
    question: "What is the difference between deferred and immediate database modification?"
  },
  {
    subject: "DBMS",
    difficulty: "Easy",
    question: "What is an index in a database?"
  },
  {
    subject: "DBMS",
    difficulty: "Medium",
    question: "What is the difference between clustered and non-clustered indexes?"
  },
  {
    subject: "DBMS",
    difficulty: "Medium",
    question: "What is a B-tree index?"
  },
  {
    subject: "DBMS",
    difficulty: "Medium",
    question: "What is a B+ tree and how is it different from a B-tree?"
  },
  {
    subject: "DBMS",
    difficulty: "Hard",
    question: "How does hashing support database indexing?"
  },

  // Database Design and Advanced Concepts
  {
    subject: "DBMS",
    difficulty: "Easy",
    question: "What is an Entity-Relationship (ER) model?"
  },
  {
    subject: "DBMS",
    difficulty: "Medium",
    question: "What are entities, attributes and relationships in an ER diagram?"
  },
  {
    subject: "DBMS",
    difficulty: "Medium",
    question: "What is the difference between strong and weak entities?"
  },
  {
    subject: "DBMS",
    difficulty: "Medium",
    question: "What is a view in DBMS and why is it used?"
  },
  {
    subject: "DBMS",
    difficulty: "Hard",
    question: "What are triggers and stored procedures in DBMS?"
  },
  {
    subject: "DBMS",
    difficulty: "Hard",
    question: "What is query execution and how does a DBMS process an SQL query?"
  },

  // DBMS - Additional Questions (Final Batch)

  {
    subject: "DBMS",
    difficulty: "Easy",
    question: "What is the difference between a relational and a non-relational database?"
  },
  {
    subject: "DBMS",
    difficulty: "Easy",
    question: "What is a composite key in DBMS?"
  },
  {
    subject: "DBMS",
    difficulty: "Medium",
    question: "What is a self join in SQL and when is it used?"
  },
  {
    subject: "DBMS",
    difficulty: "Medium",
    question: "What is a common table expression (CTE) in SQL?"
  },
  {
    subject: "DBMS",
    difficulty: "Medium",
    question: "What is the difference between a view and a materialized view?"
  },
  {
    subject: "DBMS",
    difficulty: "Hard",
    question: "What is phantom read in database transactions?"
  },
  {
    subject: "DBMS",
    difficulty: "Hard",
    question: "Explain the different transaction isolation levels in DBMS."
  },
  {
    subject: "DBMS",
    difficulty: "Hard",
    question: "What is database sharding and why is it used?"
  },
  {
    subject: "DBMS",
    difficulty: "Hard",
    question: "What is database replication and how does it improve availability?"
  },



  // CN
  {
    subject: "CN",
    difficulty: "Easy",
    question: "What is computer network?"
  },
  {
    subject: "CN",
    difficulty: "Easy",
    question: "What is IP address?"
  },
  {
    subject: "CN",
    difficulty: "Easy",
    question: "Difference between TCP and UDP?"
  },
  {
    subject: "CN",
    difficulty: "Medium",
    question: "Explain OSI model."
  },
  {
    subject: "CN",
    difficulty: "Medium",
    question: "What is subnetting?"
  },
  {
    subject: "CN",
    difficulty: "Medium",
    question: "Explain DNS."
  },
  {
    subject: "CN",
    difficulty: "Hard",
    question: "Explain congestion control."
  },
  {
    subject: "CN",
    difficulty: "Hard",
    question: "What is routing algorithm?"
  },
  {
    subject: "CN",
    difficulty: "Hard",
    question: "Explain HTTP vs HTTPS."
  },

  // CN - Additional Questions (Batch 1)

  // Network Fundamentals
  {
    subject: "CN",
    difficulty: "Easy",
    question: "What are the main components of a computer network?"
  },
  {
    subject: "CN",
    difficulty: "Easy",
    question: "What are LAN, MAN and WAN?"
  },
  {
    subject: "CN",
    difficulty: "Easy",
    question: "What is network topology and what are its types?"
  },
  {
    subject: "CN",
    difficulty: "Easy",
    question: "What is the difference between a hub, switch and router?"
  },
  {
    subject: "CN",
    difficulty: "Medium",
    question: "What is the difference between a bridge and a switch?"
  },
  {
    subject: "CN",
    difficulty: "Medium",
    question: "What are the functions of different layers in the OSI model?"
  },
  {
    subject: "CN",
    difficulty: "Medium",
    question: "How does the TCP/IP model differ from the OSI model?"
  },

  // IP Addressing
  {
    subject: "CN",
    difficulty: "Easy",
    question: "What is the difference between IPv4 and IPv6?"
  },
  {
    subject: "CN",
    difficulty: "Easy",
    question: "What are public and private IP addresses?"
  },
  {
    subject: "CN",
    difficulty: "Medium",
    question: "What is the difference between static and dynamic IP addressing?"
  },
  {
    subject: "CN",
    difficulty: "Medium",
    question: "What is a subnet mask and why is it used?"
  },
  {
    subject: "CN",
    difficulty: "Medium",
    question: "What is CIDR notation in IP addressing?"
  },
  {
    subject: "CN",
    difficulty: "Hard",
    question: "How do you calculate the number of usable hosts in an IPv4 subnet?"
  },
  {
    subject: "CN",
    difficulty: "Hard",
    question: "What is the difference between classful and classless addressing?"
  },

  // Transport Layer
  {
    subject: "CN",
    difficulty: "Easy",
    question: "What is a port number in computer networking?"
  },
  {
    subject: "CN",
    difficulty: "Easy",
    question: "What is the difference between connection-oriented and connectionless communication?"
  },
  {
    subject: "CN",
    difficulty: "Medium",
    question: "Explain the three-way handshake in TCP."
  },
  {
    subject: "CN",
    difficulty: "Medium",
    question: "How does TCP connection termination work?"
  },
  {
    subject: "CN",
    difficulty: "Medium",
    question: "What is flow control in TCP?"
  },
  {
    subject: "CN",
    difficulty: "Medium",
    question: "What is the difference between flow control and congestion control?"
  },
  {
    subject: "CN",
    difficulty: "Hard",
    question: "How does TCP ensure reliable data transmission?"
  },

  // Network Layer
  {
    subject: "CN",
    difficulty: "Easy",
    question: "What is the role of the network layer?"
  },
  {
    subject: "CN",
    difficulty: "Easy",
    question: "What is a MAC address?"
  },
  {
    subject: "CN",
    difficulty: "Medium",
    question: "What is the difference between a MAC address and an IP address?"
  },
  {
    subject: "CN",
    difficulty: "Medium",
    question: "What is ARP and how does it work?"
  },
  {
    subject: "CN",
    difficulty: "Medium",
    question: "What is ICMP and where is it used?"
  },
  {
    subject: "CN",
    difficulty: "Hard",
    question: "What is the difference between distance vector and link state routing?"
  },
  {
    subject: "CN",
    difficulty: "Hard",
    question: "What is the purpose of the Time to Live (TTL) field in an IP packet?"
  },

  // Application Layer
  {
    subject: "CN",
    difficulty: "Easy",
    question: "What is DHCP and how does it assign IP addresses?"
  },
  {
    subject: "CN",
    difficulty: "Medium",
    question: "What is the difference between HTTP and FTP?"
  },

  // CN - Additional Questions (Batch 2)

  // Data Link Layer
  {
    subject: "CN",
    difficulty: "Easy",
    question: "What are the main functions of the data link layer?"
  },
  {
    subject: "CN",
    difficulty: "Easy",
    question: "What is framing in computer networks?"
  },
  {
    subject: "CN",
    difficulty: "Medium",
    question: "What is the difference between error detection and error correction?"
  },
  {
    subject: "CN",
    difficulty: "Medium",
    question: "Explain parity checking and checksum."
  },
  {
    subject: "CN",
    difficulty: "Medium",
    question: "What is CRC (Cyclic Redundancy Check)?"
  },
  {
    subject: "CN",
    difficulty: "Hard",
    question: "Explain the Stop-and-Wait ARQ protocol."
  },
  {
    subject: "CN",
    difficulty: "Hard",
    question: "What are Go-Back-N and Selective Repeat ARQ protocols?"
  },

  // Switching and Routing
  {
    subject: "CN",
    difficulty: "Easy",
    question: "What is packet switching?"
  },
  {
    subject: "CN",
    difficulty: "Easy",
    question: "What is circuit switching?"
  },
  {
    subject: "CN",
    difficulty: "Medium",
    question: "Differentiate between packet switching and circuit switching."
  },
  {
    subject: "CN",
    difficulty: "Medium",
    question: "What is the difference between static routing and dynamic routing?"
  },
  {
    subject: "CN",
    difficulty: "Medium",
    question: "What is the purpose of a routing table?"
  },
  {
    subject: "CN",
    difficulty: "Hard",
    question: "What is the count-to-infinity problem in distance vector routing?"
  },

  // Application Layer and Protocols
  {
    subject: "CN",
    difficulty: "Easy",
    question: "What is SMTP and what is its purpose?"
  },
  {
    subject: "CN",
    difficulty: "Easy",
    question: "What are POP3 and IMAP?"
  },
  {
    subject: "CN",
    difficulty: "Medium",
    question: "What is the difference between SMTP, POP3 and IMAP?"
  },
  {
    subject: "CN",
    difficulty: "Medium",
    question: "What is the difference between HTTP GET and POST methods?"
  },
  {
    subject: "CN",
    difficulty: "Medium",
    question: "What are cookies and sessions in web communication?"
  },
  {
    subject: "CN",
    difficulty: "Hard",
    question: "How does HTTPS establish a secure connection using TLS?"
  },

  // Network Security
  {
    subject: "CN",
    difficulty: "Easy",
    question: "What is a firewall in computer networking?"
  },
  {
    subject: "CN",
    difficulty: "Easy",
    question: "What is a VPN and why is it used?"
  },
  {
    subject: "CN",
    difficulty: "Medium",
    question: "What is the difference between symmetric and asymmetric encryption?"
  },
  {
    subject: "CN",
    difficulty: "Medium",
    question: "What is the role of digital certificates in network security?"
  },
  {
    subject: "CN",
    difficulty: "Medium",
    question: "What is a proxy server?"
  },
  {
    subject: "CN",
    difficulty: "Hard",
    question: "What is a man-in-the-middle attack and how can it be prevented?"
  },
  {
    subject: "CN",
    difficulty: "Hard",
    question: "What is the difference between IDS and IPS?"
  },
  {
    subject: "CN",
    difficulty: "Hard",
    question: "What is network address translation (NAT) and how does it work?"
  },

  // CN - Additional Questions (Batch 3)

  {
    subject: "CN",
    difficulty: "Easy",
    question: "What is the difference between bandwidth and throughput?"
  },
  {
    subject: "CN",
    difficulty: "Easy",
    question: "What is network latency?"
  },
  {
    subject: "CN",
    difficulty: "Easy",
    question: "What is the purpose of the loopback address?"
  },
  {
    subject: "CN",
    difficulty: "Medium",
    question: "What is the difference between unicast, multicast and broadcast?"
  },
  {
    subject: "CN",
    difficulty: "Medium",
    question: "What is the difference between full-duplex and half-duplex communication?"
  },
  {
    subject: "CN",
    difficulty: "Medium",
    question: "What is a socket in computer networking?"
  },
  {
    subject: "CN",
    difficulty: "Hard",
    question: "Explain how the sliding window protocol works."
  },
  {
    subject: "CN",
    difficulty: "Hard",
    question: "What is the difference between QoS and best-effort service?"
  },
  {
    subject: "CN",
    difficulty: "Hard",
    question: "How does a CDN improve website performance?"
  },

  // OOPs - Additional Questions (Batch 1)

  // OOP Fundamentals
  {
    subject: "OOPs",
    difficulty: "Easy",
    question: "What is Object-Oriented Programming?"
  },
  {
    subject: "OOPs",
    difficulty: "Easy",
    question: "What are the four main pillars of OOP?"
  },
  {
    subject: "OOPs",
    difficulty: "Easy",
    question: "What is a class in OOP?"
  },
  {
    subject: "OOPs",
    difficulty: "Easy",
    question: "What is an object in OOP?"
  },
  {
    subject: "OOPs",
    difficulty: "Easy",
    question: "What is the difference between a class and an object?"
  },
  {
    subject: "OOPs",
    difficulty: "Medium",
    question: "What is encapsulation and why is it important?"
  },
  {
    subject: "OOPs",
    difficulty: "Medium",
    question: "What is abstraction in OOP?"
  },
  {
    subject: "OOPs",
    difficulty: "Medium",
    question: "Differentiate between abstraction and encapsulation."
  },

  // Inheritance
  {
    subject: "OOPs",
    difficulty: "Easy",
    question: "What is inheritance in OOP?"
  },
  {
    subject: "OOPs",
    difficulty: "Easy",
    question: "What are the different types of inheritance?"
  },
  {
    subject: "OOPs",
    difficulty: "Medium",
    question: "What is the difference between single and multiple inheritance?"
  },
  {
    subject: "OOPs",
    difficulty: "Medium",
    question: "What is multilevel inheritance?"
  },
  {
    subject: "OOPs",
    difficulty: "Medium",
    question: "What is hierarchical inheritance?"
  },
  {
    subject: "OOPs",
    difficulty: "Hard",
    question: "What is the diamond problem in multiple inheritance?"
  },
  {
    subject: "OOPs",
    difficulty: "Hard",
    question: "How does C++ solve the diamond problem using virtual inheritance?"
  },

  // Polymorphism
  {
    subject: "OOPs",
    difficulty: "Easy",
    question: "What is polymorphism in OOP?"
  },
  {
    subject: "OOPs",
    difficulty: "Easy",
    question: "What is compile-time polymorphism?"
  },
  {
    subject: "OOPs",
    difficulty: "Easy",
    question: "What is runtime polymorphism?"
  },
  {
    subject: "OOPs",
    difficulty: "Medium",
    question: "What is function overloading?"
  },
  {
    subject: "OOPs",
    difficulty: "Medium",
    question: "What is operator overloading in C++?"
  },
  {
    subject: "OOPs",
    difficulty: "Medium",
    question: "What is function overriding?"
  },
  {
    subject: "OOPs",
    difficulty: "Hard",
    question: "What is the difference between overloading and overriding?"
  },

  // Constructors and Destructors
  {
    subject: "OOPs",
    difficulty: "Easy",
    question: "What is a constructor in C++?"
  },
  {
    subject: "OOPs",
    difficulty: "Easy",
    question: "What is a destructor in C++?"
  },
  {
    subject: "OOPs",
    difficulty: "Medium",
    question: "What are default and parameterized constructors?"
  },
  {
    subject: "OOPs",
    difficulty: "Medium",
    question: "What is a copy constructor?"
  },
  {
    subject: "OOPs",
    difficulty: "Medium",
    question: "What is constructor overloading?"
  },
  {
    subject: "OOPs",
    difficulty: "Hard",
    question: "What is the order of constructor and destructor calls in inheritance?"
  },
  {
    subject: "OOPs",
    difficulty: "Hard",
    question: "What is the difference between shallow copy and deep copy?"
  },
  {
    subject: "OOPs",
    difficulty: "Hard",
    question: "Why should a base class destructor be virtual in C++?"
  },

  // OOPs - Additional Questions (Batch 2)

  // Access Specifiers and Keywords
  {
    subject: "OOPs",
    difficulty: "Easy",
    question: "What are access specifiers in C++?"
  },
  {
    subject: "OOPs",
    difficulty: "Easy",
    question: "What is the difference between public, private and protected?"
  },
  {
    subject: "OOPs",
    difficulty: "Medium",
    question: "What is the difference between a struct and a class in C++?"
  },
  {
    subject: "OOPs",
    difficulty: "Medium",
    question: "What is the use of the this pointer in C++?"
  },
  {
    subject: "OOPs",
    difficulty: "Medium",
    question: "What is the static keyword in C++ classes?"
  },

  // Advanced OOP Concepts
  {
    subject: "OOPs",
    difficulty: "Easy",
    question: "What is a virtual function in C++?"
  },
  {
    subject: "OOPs",
    difficulty: "Medium",
    question: "What is a pure virtual function?"
  },
  {
    subject: "OOPs",
    difficulty: "Medium",
    question: "What is an abstract class?"
  },
  {
    subject: "OOPs",
    difficulty: "Medium",
    question: "What is the difference between early binding and late binding?"
  },
  {
    subject: "OOPs",
    difficulty: "Hard",
    question: "How does dynamic binding work in C++?"
  },

  // Memory and Object Relationships
  {
    subject: "OOPs",
    difficulty: "Easy",
    question: "What is the difference between aggregation and composition?"
  },
  {
    subject: "OOPs",
    difficulty: "Medium",
    question: "What is association in OOP?"
  },
  {
    subject: "OOPs",
    difficulty: "Medium",
    question: "What is object slicing in C++?"
  },
  {
    subject: "OOPs",
    difficulty: "Hard",
    question: "What are smart pointers in C++?"
  },
  {
    subject: "OOPs",
    difficulty: "Hard",
    question: "What is the difference between unique_ptr, shared_ptr and weak_ptr?"
  },

  // Design and Best Practices
  {
    subject: "OOPs",
    difficulty: "Easy",
    question: "What is code reusability in OOP?"
  },
  {
    subject: "OOPs",
    difficulty: "Medium",
    question: "What are the SOLID principles of object-oriented design?"
  },
  {
    subject: "OOPs",
    difficulty: "Medium",
    question: "What is the difference between an interface and an abstract class?"
  },
  {
    subject: "OOPs",
    difficulty: "Hard",
    question: "What is the Liskov Substitution Principle?"
  },
  {
    subject: "OOPs",
    difficulty: "Hard",
    question: "What is the difference between compile-time and runtime binding in C++?"
  },


  // Aptitude - Additional Questions (Batch 1)

  // Number System
  {
    subject: "Aptitude",
    difficulty: "Easy",
    question: "What is the difference between natural numbers, whole numbers and integers?"
  },
  {
    subject: "Aptitude",
    difficulty: "Easy",
    question: "What are prime and composite numbers?"
  },
  {
    subject: "Aptitude",
    difficulty: "Medium",
    question: "How do you find the HCF and LCM of two numbers?"
  },
  {
    subject: "Aptitude",
    difficulty: "Medium",
    question: "What is divisibility and what are common divisibility rules?"
  },
  {
    subject: "Aptitude",
    difficulty: "Hard",
    question: "How do you find the remainder when a large number is divided by another number?"
  },

  // Percentage
  {
    subject: "Aptitude",
    difficulty: "Easy",
    question: "How do you calculate the percentage of a number?"
  },
  {
    subject: "Aptitude",
    difficulty: "Easy",
    question: "What is the formula for percentage increase and decrease?"
  },
  {
    subject: "Aptitude",
    difficulty: "Medium",
    question: "If a number is increased by 20% and then decreased by 20%, what is the net percentage change?"
  },
  {
    subject: "Aptitude",
    difficulty: "Medium",
    question: "How do you convert a fraction into a percentage?"
  },
  {
    subject: "Aptitude",
    difficulty: "Hard",
    question: "The price of an item increases by 25%. By what percentage should consumption decrease to keep expenditure unchanged?"
  },

  // Profit and Loss
  {
    subject: "Aptitude",
    difficulty: "Easy",
    question: "What are cost price, selling price and marked price?"
  },
  {
    subject: "Aptitude",
    difficulty: "Easy",
    question: "How do you calculate profit and loss percentages?"
  },
  {
    subject: "Aptitude",
    difficulty: "Medium",
    question: "What is the difference between discount and profit?"
  },
  {
    subject: "Aptitude",
    difficulty: "Medium",
    question: "An item is sold at a 20% profit. If its cost price is 500, what is its selling price?"
  },
  {
    subject: "Aptitude",
    difficulty: "Hard",
    question: "An item is sold at successive discounts of 10% and 20%. What is the equivalent single discount?"
  },

  // Ratio and Proportion
  {
    subject: "Aptitude",
    difficulty: "Easy",
    question: "What is ratio and proportion?"
  },
  {
    subject: "Aptitude",
    difficulty: "Easy",
    question: "How do you simplify a ratio?"
  },
  {
    subject: "Aptitude",
    difficulty: "Medium",
    question: "Divide 600 between two people in the ratio 2:3."
  },
  {
    subject: "Aptitude",
    difficulty: "Medium",
    question: "What is the difference between direct and inverse proportion?"
  },
  {
    subject: "Aptitude",
    difficulty: "Hard",
    question: "If A:B = 2:3 and B:C = 4:5, find the ratio A:B:C."
  },

  // Average
  {
    subject: "Aptitude",
    difficulty: "Easy",
    question: "What is the formula for calculating the average of a set of numbers?"
  },
  {
    subject: "Aptitude",
    difficulty: "Easy",
    question: "Find the average of the first 10 natural numbers."
  },
  {
    subject: "Aptitude",
    difficulty: "Medium",
    question: "The average of five numbers is 20. If one number is removed, the average becomes 18. Find the removed number."
  },
  {
    subject: "Aptitude",
    difficulty: "Medium",
    question: "How does adding a new value affect the average of a data set?"
  },
  {
    subject: "Aptitude",
    difficulty: "Hard",
    question: "The average age of 10 people is 25 years. If two people leave and the average becomes 24 years, find the average age of the two people who left."
  },

  // Time and Work
  {
    subject: "Aptitude",
    difficulty: "Easy",
    question: "How do you calculate the work done by a person in one day?"
  },
  {
    subject: "Aptitude",
    difficulty: "Easy",
    question: "If a person completes a task in 10 days, what fraction of the work is completed in one day?"
  },
  {
    subject: "Aptitude",
    difficulty: "Medium",
    question: "If A can complete a task in 10 days and B in 15 days, how long will they take working together?"
  },
  {
    subject: "Aptitude",
    difficulty: "Medium",
    question: "What is the relationship between the number of workers and the time required to complete a fixed task?"
  },
  {
    subject: "Aptitude",
    difficulty: "Hard",
    question: "A and B together complete a task in 12 days. A alone takes 20 days. How many days will B alone take?"
  },

  // Aptitude - Additional Questions (Batch 2)

  // Time, Speed and Distance
  {
    subject: "Aptitude",
    difficulty: "Easy",
    question: "What is the relationship between speed, distance and time?"
  },
  {
    subject: "Aptitude",
    difficulty: "Easy",
    question: "What is the difference between average speed and average velocity?"
  },
  {
    subject: "Aptitude",
    difficulty: "Medium",
    question: "A car travels 120 km in 3 hours. Calculate its average speed."
  },
  {
    subject: "Aptitude",
    difficulty: "Medium",
    question: "How do you calculate relative speed when two objects move in opposite directions?"
  },
  {
    subject: "Aptitude",
    difficulty: "Hard",
    question: "A train crosses a pole in 10 seconds and a platform in 30 seconds. How can you calculate the platform length?"
  },

  // Simple and Compound Interest
  {
    subject: "Aptitude",
    difficulty: "Easy",
    question: "What is simple interest and how is it calculated?"
  },
  {
    subject: "Aptitude",
    difficulty: "Easy",
    question: "What is compound interest?"
  },
  {
    subject: "Aptitude",
    difficulty: "Medium",
    question: "What is the difference between simple interest and compound interest?"
  },
  {
    subject: "Aptitude",
    difficulty: "Medium",
    question: "Calculate the simple interest on 5000 at 10% per annum for 2 years."
  },
  {
    subject: "Aptitude",
    difficulty: "Hard",
    question: "How does the frequency of compounding affect compound interest?"
  },

  // Mixtures and Alligation
  {
    subject: "Aptitude",
    difficulty: "Easy",
    question: "What is the concept of mixtures in quantitative aptitude?"
  },
  {
    subject: "Aptitude",
    difficulty: "Medium",
    question: "What is the alligation rule and how is it used?"
  },
  {
    subject: "Aptitude",
    difficulty: "Medium",
    question: "A mixture contains milk and water in the ratio 3:2. Find the percentage of milk."
  },
  {
    subject: "Aptitude",
    difficulty: "Hard",
    question: "A container has 40 litres of milk. If 10 litres are removed and replaced with water, what fraction of milk remains?"
  },

  // Permutation and Combination
  {
    subject: "Aptitude",
    difficulty: "Easy",
    question: "What is a permutation?"
  },
  {
    subject: "Aptitude",
    difficulty: "Easy",
    question: "What is a combination?"
  },
  {
    subject: "Aptitude",
    difficulty: "Medium",
    question: "What is the difference between permutation and combination?"
  },
  {
    subject: "Aptitude",
    difficulty: "Medium",
    question: "In how many ways can 3 people be arranged in a row?"
  },
  {
    subject: "Aptitude",
    difficulty: "Hard",
    question: "How many different arrangements can be made using the letters of the word LEVEL?"
  },

  // Probability
  {
    subject: "Aptitude",
    difficulty: "Easy",
    question: "What is probability and what is its range?"
  },
  {
    subject: "Aptitude",
    difficulty: "Easy",
    question: "What is the probability of getting a head when a fair coin is tossed?"
  },
  {
    subject: "Aptitude",
    difficulty: "Medium",
    question: "What is the probability of getting an even number when a fair die is rolled?"
  },
  {
    subject: "Aptitude",
    difficulty: "Medium",
    question: "What are independent and dependent events in probability?"
  },
  {
    subject: "Aptitude",
    difficulty: "Hard",
    question: "What is the difference between mutually exclusive and independent events?"
  },

  // Logical and Data Interpretation
  {
    subject: "Aptitude",
    difficulty: "Easy",
    question: "What are number series questions in logical reasoning?"
  },
  {
    subject: "Aptitude",
    difficulty: "Easy",
    question: "What is coding-decoding in logical reasoning?"
  },
  {
    subject: "Aptitude",
    difficulty: "Medium",
    question: "How do you solve blood relation problems in logical reasoning?"
  },
  {
    subject: "Aptitude",
    difficulty: "Medium",
    question: "What information can be interpreted from a bar graph?"
  },
  {
    subject: "Aptitude",
    difficulty: "Medium",
    question: "How do you calculate percentage change from a data interpretation table?"
  },
  {
    subject: "Aptitude",
    difficulty: "Hard",
    question: "What strategies can be used to solve seating arrangement problems efficiently?"
  },

  // Aptitude - Additional Questions (Batch 3)

  // Logical Reasoning
  {
    subject: "Aptitude",
    difficulty: "Easy",
    question: "What is syllogism and how do you solve syllogism questions?"
  },
  {
    subject: "Aptitude",
    difficulty: "Medium",
    question: "What are direction sense problems in logical reasoning?"
  },
  {
    subject: "Aptitude",
    difficulty: "Medium",
    question: "How do you identify the missing number in a number matrix?"
  },

  // Quantitative Aptitude
  {
    subject: "Aptitude",
    difficulty: "Medium",
    question: "What is the partnership concept in quantitative aptitude?"
  },
  {
    subject: "Aptitude",
    difficulty: "Hard",
    question: "A sum of money doubles itself in 8 years at simple interest. In how many years will it become three times?"
  },
  {
    subject: "Aptitude",
    difficulty: "Hard",
    question: "What is the difference between mean, median and mode?"
  },


];

export default questions;