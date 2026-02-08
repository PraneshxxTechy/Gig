import { Module, SubModule, Article } from './types';

export const mockModules: Module[] = [
  { id: '1', title: 'Python Fundamentals', description: 'Learn the basics of Python programming for data science applications.', order: 1 },
  { id: '2', title: 'Statistics & Probability', description: 'Essential statistical concepts and probability theory for data analysis.', order: 2 },
  { id: '3', title: 'Machine Learning', description: 'Introduction to machine learning algorithms and practical techniques.', order: 3 },
  { id: '4', title: 'Data Visualization', description: 'Create compelling data visualizations with Python libraries.', order: 4 },
];

export const mockSubModules: SubModule[] = [
  { id: '1', moduleId: '1', title: 'Variables & Data Types', description: 'Understanding Python data types and variable assignment', order: 1 },
  { id: '2', moduleId: '1', title: 'Control Flow', description: 'Loops, conditionals, and function definitions', order: 2 },
  { id: '3', moduleId: '1', title: 'Data Structures', description: 'Lists, dictionaries, sets, and tuples', order: 3 },
  { id: '4', moduleId: '2', title: 'Descriptive Statistics', description: 'Mean, median, mode, and distributions', order: 1 },
  { id: '5', moduleId: '2', title: 'Probability Theory', description: 'Probability distributions and Bayes\' theorem', order: 2 },
  { id: '6', moduleId: '3', title: 'Supervised Learning', description: 'Regression and classification algorithms', order: 1 },
  { id: '7', moduleId: '3', title: 'Unsupervised Learning', description: 'Clustering and dimensionality reduction', order: 2 },
  { id: '8', moduleId: '4', title: 'Matplotlib Basics', description: 'Creating plots with Matplotlib', order: 1 },
  { id: '9', moduleId: '4', title: 'Seaborn & Plotly', description: 'Advanced interactive visualization libraries', order: 2 },
];

export const mockArticles: Article[] = [
  {
    id: '1',
    subModuleId: '1',
    title: 'Introduction to Python Variables',
    content: `# Introduction to Python Variables

Variables in Python are used to store data values. Unlike other programming languages, Python has no command for declaring a variable.

## Creating Variables

A variable is created the moment you first assign a value to it:

\`\`\`python
x = 5
y = "Hello, World!"
print(x)
print(y)
\`\`\`

## Variable Names

A variable can have a short name (like x and y) or a more descriptive name (age, carname, total_volume).

### Rules for Python variables:
- Must start with a letter or underscore
- Cannot start with a number
- Can only contain alpha-numeric characters and underscores
- Are case-sensitive

## Data Types

Python has the following built-in data types:

| Category | Types |
|----------|-------|
| Text | str |
| Numeric | int, float, complex |
| Sequence | list, tuple, range |
| Mapping | dict |
| Set | set, frozenset |
| Boolean | bool |

## Type Checking

You can check the type of any variable using the \`type()\` function:

\`\`\`python
x = 5
print(type(x))  # <class 'int'>

y = "Hello"
print(type(y))  # <class 'str'>
\`\`\`

> **Tip:** Python is dynamically typed, meaning you don't need to declare variable types explicitly.`,
    isPublished: true,
    createdAt: '2024-01-15',
    updatedAt: '2024-01-15',
  },
  {
    id: '2',
    subModuleId: '1',
    title: 'Python Data Types Deep Dive',
    content: `# Python Data Types Deep Dive

Understanding data types is fundamental to programming in Python.

## Numeric Types

Python supports three numeric types:

\`\`\`python
# Integer
x = 10

# Float
y = 3.14

# Complex
z = 1 + 2j
\`\`\`

## String Operations

Strings are sequences of characters:

\`\`\`python
name = "Data Science"
print(name.upper())    # DATA SCIENCE
print(name.lower())    # data science
print(len(name))       # 12
print(name[0:4])       # Data
\`\`\`

## Type Conversion

Convert between types using built-in functions:

\`\`\`python
x = int("10")      # 10
y = float("3.14")  # 3.14
z = str(42)        # "42"
\`\`\``,
    isPublished: true,
    createdAt: '2024-01-16',
    updatedAt: '2024-01-16',
  },
  {
    id: '3',
    subModuleId: '2',
    title: 'If Statements and Loops',
    content: `# Control Flow in Python

Control flow determines the order in which code executes.

## If Statements

\`\`\`python
age = 18

if age >= 18:
    print("Adult")
elif age >= 13:
    print("Teenager")
else:
    print("Child")
\`\`\`

## For Loops

\`\`\`python
fruits = ["apple", "banana", "cherry"]

for fruit in fruits:
    print(fruit)
\`\`\`

## While Loops

\`\`\`python
count = 0
while count < 5:
    print(count)
    count += 1
\`\`\``,
    isPublished: true,
    createdAt: '2024-01-18',
    updatedAt: '2024-01-18',
  },
  {
    id: '4',
    subModuleId: '4',
    title: 'Understanding Mean, Median, and Mode',
    content: `# Understanding Mean, Median, and Mode

Descriptive statistics help us summarize and understand data.

## Mean (Average)

The mean is the sum of all values divided by the number of values.

\`\`\`python
import numpy as np

data = [10, 20, 30, 40, 50]
mean = np.mean(data)
print(f"Mean: {mean}")  # Mean: 30.0
\`\`\`

## Median

The median is the middle value when data is sorted:

\`\`\`python
data = [1, 3, 5, 7, 9]
median = np.median(data)
print(f"Median: {median}")  # Median: 5.0
\`\`\`

## Mode

The mode is the most frequently occurring value:

\`\`\`python
from scipy import stats

data = [1, 2, 2, 3, 3, 3, 4]
mode = stats.mode(data)
print(f"Mode: {mode.mode}")  # Mode: 3
\`\`\``,
    isPublished: true,
    createdAt: '2024-01-20',
    updatedAt: '2024-01-20',
  },
  {
    id: '5',
    subModuleId: '6',
    title: 'Linear Regression Explained',
    content: `# Linear Regression

Linear regression is one of the foundational ML algorithms.

## Coming Soon

This article is currently being prepared. Check back soon!`,
    isPublished: false,
    createdAt: '2024-02-01',
    updatedAt: '2024-02-01',
  },
  {
    id: '6',
    subModuleId: '8',
    title: 'Getting Started with Matplotlib',
    content: `# Getting Started with Matplotlib

Matplotlib is the most widely used plotting library in Python.

## Your First Plot

\`\`\`python
import matplotlib.pyplot as plt

x = [1, 2, 3, 4, 5]
y = [2, 4, 6, 8, 10]

plt.plot(x, y)
plt.xlabel('X axis')
plt.ylabel('Y axis')
plt.title('My First Plot')
plt.show()
\`\`\`

## Bar Charts

\`\`\`python
categories = ['A', 'B', 'C', 'D']
values = [23, 45, 56, 78]

plt.bar(categories, values, color='teal')
plt.title('Bar Chart Example')
plt.show()
\`\`\`

> Matplotlib integrates seamlessly with NumPy and Pandas for powerful data visualization workflows.`,
    isPublished: true,
    createdAt: '2024-02-05',
    updatedAt: '2024-02-05',
  },
];
