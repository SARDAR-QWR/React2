import React from "react";
import "./App.css";

// Section Component
const Section = ({ id, title, children }) => (
  <section id={id} className="section">
    <h2>{title}</h2>
    {children}
  </section>
);

// Code block component
const CodeBlock = ({ code }) => (
  <pre>
    <code>{code}</code>
  </pre>
);

function App() {
  return (
    <div className="App">
      <header>
        <h1>Data Structures & Algorithms (DSA) Concepts</h1>
      </header>

      <nav>
        <a href="#intro">Introduction</a>
        <a href="#ds">Data Structures</a>
        <a href="#algorithms">Algorithms</a>
        <a href="#complexity">Complexity</a>
      </nav>

      <main>
        <Section id="intro" title="Introduction">
          <p>
            Data Structures and Algorithms (DSA) are the backbone of
            efficient programming. They help solve problems efficiently and
            optimize resources.
          </p>
          <ul>
            <li>Data Structures: Organize and store data</li>
            <li>Algorithms: Step-by-step procedure to solve problems</li>
          </ul>
        </Section>

        <Section id="ds" title="Data Structures">
          <h3>Arrays</h3>
          <p>Linear collection of elements stored at contiguous memory locations.</p>
          <CodeBlock code={`int arr[5] = {1, 2, 3, 4, 5};`} />

          <h3>Linked List</h3>
          <p>Collection of nodes where each node points to the next.</p>
          <CodeBlock code={`struct Node { int data; Node* next; };`} />

          <h3>Stack</h3>
          <p>LIFO (Last In First Out) data structure.</p>

          <h3>Queue</h3>
          <p>FIFO (First In First Out) data structure.</p>

          <h3>Trees</h3>
          <ul>
            <li>Binary Tree</li>
            <li>Binary Search Tree</li>
            <li>AVL Tree</li>
          </ul>

          <h3>Graphs</h3>
          <ul>
            <li>Directed / Undirected</li>
            <li>Weighted / Unweighted</li>
          </ul>

          <h3>Hashing</h3>
          <p>Stores key-value pairs for fast retrieval using hash functions.</p>
        </Section>

        <Section id="algorithms" title="Algorithms">
          <h3>Sorting</h3>
          <ul>
            <li>Bubble Sort</li>
            <li>Selection Sort</li>
            <li>Insertion Sort</li>
            <li>Merge Sort</li>
            <li>Quick Sort</li>
          </ul>

          <h3>Searching</h3>
          <ul>
            <li>Linear Search</li>
            <li>Binary Search</li>
          </ul>

          <h3>Recursion</h3>
          <p>Function calling itself to solve subproblems.</p>

          <h3>Dynamic Programming</h3>
          <p>Technique to optimize recursive solutions by storing results.</p>

          <h3>Greedy Algorithms</h3>
          <p>Choose the best option at each step.</p>

          <h3>Graph Algorithms</h3>
          <ul>
            <li>Dijkstra’s Algorithm</li>
            <li>BFS / DFS</li>
            <li>Prim’s / Kruskal’s Algorithm</li>
          </ul>
        </Section>

        <Section id="complexity" title="Time & Space Complexity">
          <p>Understanding efficiency of algorithms:</p>
          <ul>
            <li>O(1) – Constant Time</li>
            <li>O(n) – Linear Time</li>
            <li>O(log n) – Logarithmic Time</li>
            <li>O(n²) – Quadratic Time</li>
          </ul>
          <p>Space Complexity refers to the extra memory an algorithm uses.</p>
        </Section>
      </main>

      <footer>
        &copy; 2025 DSA Concepts Page
      </footer>
    </div>
  );
}

export default App;
