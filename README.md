# MLS Database Final Project

## CIS 290 Database Fundamentals

**Presented by:** Patrick Ascanoa

<!-- **Date:** December 19, 2025 -->

---

## Table of Contents

1. [Project Overview](#1-project-overview)
2. [Database Design & Table Import](#2-database-design--table-import)
3. [Entity-Relationship Diagram](#3-entity-relationship-e-r-diagram)
4. [Table Indexing](#4-table-indexing-for-performance)
5. [Constraints Implementation](#5-constraints-implementation)
6. [Database Views](#6-database-views)
7. [Reports & Visualizations](#7-reports--visualizations)
8. [Sequences & Triggers](#8-sequences--triggers)
9. [Database Project Summary](#9-database-project-summary)

---

## 1. Project Overview

### Database Theme: Major League Soccer (MLS) Statistics

**Purpose:** A comprehensive database system to track three main things:

- Player information and demographics
- Club information
- Performance statistics across seasons

---

## 2. Database Design & Table Import

#### Table 1: MLS_PLAYERS

This table represents the players themselves — essentially, the people on the field. It stores:

- **Primary Key:** PLAYER_ID
- **Fields:** Player name, height, weight, date of birth, nationality, position
- **Import Method:** CSV import from [`players.csv`](data/players.csv)

![Import MLS_PLAYERS Table](screenshots/IMPORT%20TABLE%20MLS_PLAYERS%20CSV.png)

---

#### Table 2: MLS_CLUBS

This table captures information about the teams themselves. It stores:

- **Primary Key:** CLUB_ID
- **Fields:** Club name, slug, short name, abbreviation
- **Import Method:** CSV import from [`clubs.csv`](data/clubs.csv)

![Import MLS_CLUBS Table](screenshots/IMPORT%20TABLE%20MLS_CLUBS%20CSV.png)

---

#### Table 3: MLS_PLAYER_STATS

This table links players to clubs for a specific season and stores:

- **Primary Key:** PLAYER_STAT_ID
- **Fields:** Player short name, player ID, club ID, season, matches played, minutes played, goals, assists, shots on target, passes, pass accuracy
- **Foreign Keys:** References MLS_PLAYERS and MLS_CLUBS
- **Import Method:** CSV import from [`player_stats.csv`](data/player_stats.csv)

![Import MLS_PLAYER_STATS Table](screenshots/IMPORT%20TABLE%20MLS_PLAYER_STATS%20CSV.png)

---

## 3. Entity-Relationship (E-R) Diagram

### Database Relationships

- **MLS_PLAYERS** (1) ↔ (Many) **MLS_PLAYER_STATS**
- Each player can have multiple statistical records
- **MLS_CLUBS** (1) ↔ (Many) **MLS_PLAYER_STATS**
- Each club can have many player stats associated with it

The ER diagram illustrates the one-to-many relationships between players/clubs and their statistics.

![ER Diagram for MLS_STATS](screenshots/ER%20DIAGRAM%20FOR%20MLS_STATS.png)

---

## 4. Table Indexing for Performance

### Index Strategy

**Purpose:** Optimize query performance for frequently accessed columns

#### Indexes Created:

- **MLS_PLAYERS:** Nationality, Position
- **MLS_CLUBS:** Club Name, Abbreviation
- **MLS_PLAYER_STATS:** Player ID, Club ID, Season, Composite (Player ID + Season)

![Index Queries for Performance](screenshots/INDEXES%20QUERIES%20FOR%20PERFORMANCE.png)

---

## 5. Constraints Implementation

### MLS_PLAYERS Constraints

#### Constraint Types Applied:

1. **Primary Key:** PLAYER_ID
2. **NOT NULL:** PLAYER_NAME, DOB
3. **CHECK Constraint:** Position must be in ('Goalkeeper', 'Defender', 'Midfielder', 'Forward', 'Winger')

![MLS_PLAYERS Constraints Query](screenshots/CONSTRAINTS%20QUERIES%20FOR%20MLS_PLAYERS.png)

---

### MLS_PLAYERS Constraints (Visual)

![MLS_PLAYERS Constraints Table](screenshots/CONSTRAINTS%20TABLE%20FOR%20MLS_PLAYERS.png)

---

### MLS_CLUBS Constraints

#### Constraint Types Applied:

1. **Primary Key:** CLUB_ID
2. **NOT NULL:** CLUB_NAME, ABBREVIATION
3. **CHECK Constraint:** Abbreviation length must be ≤ 4 characters

![MLS_CLUBS Constraints Query](screenshots/CONSTRAINTS%20QUERIES%20FOR%20MLS_CLUBS.png)

---

### MLS_CLUBS Constraints (Visual)

![MLS_CLUBS Constraints Table](screenshots/CONSTRAINTS%20TABLE%20FOR%20MLS_CLUBS.png)

---

### MLS_PLAYER_STATS Constraints

#### Constraint Types Applied:

1. **Primary Key:** PLAYER_STAT_ID
2. **Foreign Keys:** References MLS_PLAYERS and MLS_CLUBS
3. **NOT NULL:** PLAYER_SHORT_NAME, SEASON, MATCHES_PLAYED
4. **CHECK Constraint:** MATCHES_PLAYED must be ≥ 10

![MLS_PLAYER_STATS Constraints Query](screenshots/CONSTRAINTS%20QUERIES%20FOR%20MLS_PLAYER_STATS.png)

---

### MLS_PLAYER_STATS Constraints (Visual)

![MLS_PLAYER_STATS Constraints Table](screenshots/CONSTRAINTS%20TABLE%20FOR%20MLS_PLAYER_STATS.png)

---

## 6. Database Views

### Four Advanced Views with Complex SQL Features

1. **MLS_PLAYER_OVERVIEW** - Contains Calculated Fields
2. **MLS_CLUB_SCORING_SUMMARY** - Uses Functions and Grouping
3. **MLS_PLAYER_PERFORMANCE_LEVEL** - Implements CASE Statements
4. **MLS_ABOVE_AVG_PASSERS** - Contains Subquery

---

## View 1: Player Overview

### Contains: Calculated Fields

**Overview:** This view gives a clear picture of each player’s performance in a season and calculates goals per match and total contributions.

**Calculated Fields:**

- Goals per match: `GOALS / MATCHES_PLAYED`
- Total contributions: `GOALS + ASSISTS`

**Joins:** INNER JOIN with MLS_PLAYER_STATS, LEFT JOIN with MLS_CLUBS

![Player Overview Query](screenshots/VIEW%20QUERY%20FOR%20MLS_PLAYER_OVERVIEW.png)

---

### View 1: Results

![Player Overview Table](screenshots/VIEW%20TABLE%20FOR%20MLS_PLAYER_OVERVIEW.png)

---

## View 2: Club Scoring Summary

### Contains: Functions and Grouping

**Overview:** This view aggregates club-level statistics across multiple seasons

**SQL Functions Used:**

- `COUNT(DISTINCT)` - Count unique goalscorers
- `SUM()` - Total goals and assists
- `AVG()` - Average goals per player
- `GROUP BY` - Aggregate by club

![Club Scoring Summary Query](screenshots/VIEW%20QUERY%20FOR%20MLS_CLUB_SCORING_SUMMARY.png)

---

### View 2: Results

![Club Scoring Summary Table](screenshots/VIEW%20TABLE%20FOR%20MLS_CLUB_SCORING_SUMMARY.png)

---

## View 3: Player Performance Level

### Contains: CASE Statements

**Purpose:** Classify players as Elite or World-Class based on their position

**CASE Logic:**

- **Forwards:** Elite if ≥20 goals
- **Midfielders:** Elite if ≥10 assists
- **Wingers:** Elite if goals + assists ≥15

Groups players by ID and position to calculate totals.

![Player Performance Level Query](screenshots/VIEW%20QUERY%20FOR%20MLS_PLAYER_PERFORMANCE_LEVEL.png)

---

### View 3: Results

![Player Performance Level Table](screenshots/VIEW%20TABLE%20FOR%20MLS_PLAYER_PERFORMANCE_LEVEL.png)

---

## View 4: Above Average Passers

### Contains: Subquery

**Purpose:** Identify players who pass more accurately than their club’s average

**Subquery Features:**

- Correlated subquery in WHERE clause
- Calculates club average pass accuracy
- Filters players exceeding that club average and with more than 100 passes

![Above Average Passers Query](screenshots/VIEW%20QUERY%20FOR%20MLS_ABOVE_AVG_PASSERS.png)

---

### View 4: Results

![Above Average Passers Table](screenshots/VIEW%20TABLE%20FOR%20MLS_ABOVE_AVG_PASSERS.png)

---

## 7. Reports & Visualizations

### Report 1: Top 10 Scorers (Chart)

**Chart Type:** Bar Chart

**Data Source:** MLS_PLAYER_STATS table ordered by goals scored

**Insights:** Visual representation of the league's most prolific goal scorers

![Top 10 Scorers Chart](screenshots/CHART%20FOR%20TOP%2010%20SCORERS.png)

---

### Report 2: Players with Most Matches Played (Chart)

**Chart Type:** Bar Chart

**Data Source:** MLS_PLAYER_STATS table ordered by matches played

**Insights:** Highlights the most consistent and durable players in the league

![Players with Most Matches Played Chart](screenshots/CHART%20FOR%20PLAYERS%20WITH%20MOST%20MATCHES%20PLAYED.png)

---

## 8. Sequences & Triggers

### Autoincrement System Implementation

**Purpose:** Automatically generate unique primary key values for new records. This ensures we have no duplicate records.

**Implementation:**

- Created sequences for each table
- Created BEFORE INSERT triggers
- Triggers check if ID is NULL and assign next sequence value

**Tables with Auto-increment:**

- MLS_PLAYERS (SEQ_MLS_PLAYERS)
- MLS_CLUBS (SEQ_MLS_CLUBS)
- MLS_PLAYER_STATS (SEQ_MLS_PLAYER_STATS)

---

### Sequences & Triggers: Code

![Sequence and Trigger Queries](screenshots/SEQUENCE%20AND%20TRIGGER%20QUERIES%20FOR%20MLS_PLAYER_STATS.png)

---

### Sequences & Triggers: Result

**Example: MLS_PLAYER_STATS Trigger**

![Trigger Table for MLS_PLAYER_STATS](screenshots/TRIGGER%20TABLE%20FOR%20MLS_PLAYER_STATS.png)

The trigger automatically populates PLAYER_STAT_ID when new records are inserted.

---

## 9. Database Project Summary

### Requirements Completed ✓

1. ✓ **Three Tables Designed** - MLS_PLAYERS, MLS_CLUBS, MLS_PLAYER_STATS
2. ✓ **E-R Diagram Created** - One-to-many relationships visualized
3. ✓ **Tables Indexed** - 8 indexes for optimized performance
4. ✓ **Constraints Applied** - Primary keys, foreign keys, NOT NULL, CHECK constraints
5. ✓ **Four Views Created** - Calculated fields, functions/grouping, CASE, subquery
6. ✓ **Two Reports Generated** - Bar charts for top scorers and match participation
7. ✓ **Autoincrement System** - Sequences and triggers for all tables

---

### Data Sources

- [`players.csv`](data/players.csv) - Player demographic information
- [`clubs.csv`](data/clubs.csv) - MLS club details
- [`player_stats.csv`](data/player_stats.csv) - Performance statistics
