import React, { useState } from 'react';
import { DSA_HIGHLIGHTS } from '../data/portfolioData';
import { Code2, Terminal, CheckCircle2, Sparkles, Cpu, GitBranch, ArrowRight } from 'lucide-react';

export default function DSA() {
  const [selectedTopic, setSelectedTopic] = useState(0);

  const topicSamples = [
    {
      topic: "Arrays & Two Pointers",
      problem: "Optimal Subarray / Window Sum",
      complexity: "Time: O(N) | Space: O(1)",
      codeSnippet: `// Sliding Window Optimization
int maxSubarraySum(int[] nums, int k) {
    int maxVal = 0, current = 0;
    for (int i = 0; i < k; i++) current += nums[i];
    maxVal = current;
    for (int i = k; i < nums.length; i++) {
        current += nums[i] - nums[i - k];
        maxVal = Math.max(maxVal, current);
    }
    return maxVal;
}`
    },
    {
      topic: "Trees & Binary Search Trees",
      problem: "Lowest Common Ancestor in BST",
      complexity: "Time: O(H) | Space: O(1) iterative",
      codeSnippet: `// Iterative BST Traversal
TreeNode lowestCommonAncestor(TreeNode root, TreeNode p, TreeNode q) {
    TreeNode curr = root;
    while (curr != null) {
        if (p.val > curr.val && q.val > curr.val) curr = curr.right;
        else if (p.val < curr.val && q.val < curr.val) curr = curr.left;
        else return curr;
    }
    return null;
}`
    },
    {
      topic: "Graphs & BFS/DFS",
      problem: "Connected Components & Cycle Check",
      complexity: "Time: O(V + E) | Space: O(V)",
      codeSnippet: `// BFS Traversal with Visited Set
boolean hasCycle(int u, List<List<Integer>> adj, boolean[] visited, int parent) {
    visited[u] = true;
    for (int v : adj.get(u)) {
        if (!visited[v]) {
            if (hasCycle(v, adj, visited, u)) return true;
        } else if (v != parent) return true;
    }
    return false;
}`
    },
    {
      topic: "SQL Query Tuning",
      problem: "Indexed Group Aggregation & Joins",
      complexity: "Plan: Index Scan (Zero full table scan)",
      codeSnippet: `-- Optimized Analytical Query with Indexing
SELECT d.dept_name, COUNT(e.id) AS total_staff,
       ROUND(AVG(e.salary), 2) AS avg_compensation
FROM departments d
JOIN employees e ON d.id = e.dept_id
WHERE e.status = 'ACTIVE'
GROUP BY d.id, d.dept_name
HAVING COUNT(e.id) > 5;`
    }
  ];

  return (
    <section id="dsa" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="space-y-3 mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-900 border border-slate-800 text-cyan-400 text-xs font-mono">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Algorithmic Rigor</span>
          </div>
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              {DSA_HIGHLIGHTS.headline}
            </h2>
            <div className="inline-flex items-center gap-3 px-4 py-2 rounded-xl bg-dark-900 border border-cyan-500/30 text-cyan-400 font-mono text-sm self-start md:self-auto">
              <span className="w-2.5 h-2.5 rounded-full bg-cyan-400 animate-pulse" />
              <span>{DSA_HIGHLIGHTS.count} Problems Solved</span>
            </div>
          </div>
          <p className="text-slate-400 text-base max-w-2xl">
            Active practice across LeetCode & GeeksforGeeks, focused on algorithmic complexity, optimal data structures, and edge-case resilience.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left: Core Categories & Platforms */}
          <div className="lg:col-span-5 space-y-4">
            <div className="p-4 rounded-xl bg-dark-900/60 border border-slate-800 flex items-center justify-between">
              <span className="text-xs font-mono text-slate-400">Competitive Coding Platforms:</span>
              <div className="flex gap-2">
                {DSA_HIGHLIGHTS.platforms.map((p) => (
                  <span
                    key={p}
                    className="px-2.5 py-1 text-xs font-semibold rounded bg-dark-950 text-cyan-300 border border-cyan-900/50"
                  >
                    {p}
                  </span>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              {topicSamples.map((item, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedTopic(idx)}
                  className={`w-full text-left p-3.5 rounded-xl border transition-all duration-200 flex items-center justify-between ${
                    selectedTopic === idx
                      ? 'bg-dark-900 border-cyan-500/50 text-white shadow-lg shadow-cyan-950/20'
                      : 'bg-dark-950/60 border-slate-800/80 text-slate-400 hover:text-slate-200 hover:bg-dark-900/40'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className={`p-1.5 rounded-lg ${selectedTopic === idx ? 'bg-cyan-500/20 text-cyan-400' : 'bg-slate-900 text-slate-500'}`}>
                      <Code2 className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-xs font-semibold">{item.topic}</div>
                      <div className="text-[11px] text-slate-400">{item.problem}</div>
                    </div>
                  </div>
                  <ArrowRight className={`w-3.5 h-3.5 transition-transform ${selectedTopic === idx ? 'text-cyan-400 translate-x-0.5' : 'text-slate-600'}`} />
                </button>
              ))}
            </div>

            {/* Core CS checklist */}
            <div className="p-4 rounded-xl bg-dark-900/40 border border-slate-800 space-y-2">
              <span className="text-[11px] font-mono text-slate-400 uppercase tracking-wider block">Foundational Competencies</span>
              <div className="grid grid-cols-2 gap-2 text-xs text-slate-300">
                <span className="flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-cyan-400" /> OOP Design</span>
                <span className="flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-cyan-400" /> DBMS & SQL</span>
                <span className="flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-cyan-400" /> Operating Systems</span>
                <span className="flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-cyan-400" /> Computer Networks</span>
              </div>
            </div>
          </div>

          {/* Right: Code Sample Terminal Window */}
          <div className="lg:col-span-7">
            <div className="rounded-xl border border-slate-800 bg-dark-950 shadow-2xl overflow-hidden">
              <div className="flex items-center justify-between px-4 py-3 bg-dark-900 border-b border-slate-800">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-rose-500/80" />
                  <div className="w-3 h-3 rounded-full bg-amber-500/80" />
                  <div className="w-3 h-3 rounded-full bg-emerald-500/80" />
                  <span className="ml-2 text-xs font-mono text-slate-400">
                    dsa-solution.java
                  </span>
                </div>
                <span className="text-[11px] font-mono text-cyan-400 bg-cyan-950/40 px-2.5 py-0.5 rounded border border-cyan-800/40">
                  {topicSamples[selectedTopic].complexity}
                </span>
              </div>

              <div className="p-5 font-mono text-xs text-slate-200 overflow-x-auto leading-relaxed min-h-[260px] bg-dark-950/90">
                <pre>{topicSamples[selectedTopic].codeSnippet}</pre>
              </div>

              <div className="px-4 py-2.5 bg-dark-900 border-t border-slate-800 text-[11px] font-mono text-slate-400 flex items-center justify-between">
                <span>Methodical edge-case handling & asymptotic bounds</span>
                <span className="text-emerald-400">PASSED 100% test cases</span>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
