-- Database Setup for Todo List Application
-- Run this SQL in your Neon database console

CREATE TABLE IF NOT EXISTS todos (
  id SERIAL PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  description TEXT,
  completed BOOLEAN DEFAULT false,
  priority VARCHAR(20) CHECK (priority IN ('low', 'medium', 'high')),
  due_date TIMESTAMP,
  category VARCHAR(100),
  tags TEXT[],
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Optional: Insert sample data for testing
INSERT INTO todos (title, description, priority, due_date, category, tags)
VALUES
  ('Complete project proposal', 'Write and submit the Q1 project proposal', 'high', NOW() + INTERVAL '2 days', 'Work', ARRAY['urgent', 'documentation']),
  ('Buy groceries', 'Milk, eggs, bread, vegetables', 'medium', NOW() + INTERVAL '1 day', 'Personal', ARRAY['shopping', 'home']),
  ('Schedule dentist appointment', NULL, 'low', NOW() + INTERVAL '7 days', 'Personal', ARRAY['health']),
  ('Review pull requests', 'Review and merge pending PRs on GitHub', 'high', NOW() + INTERVAL '3 hours', 'Work', ARRAY['code-review', 'urgent']),
  ('Learn React hooks', 'Study useState, useEffect, and custom hooks', 'medium', NULL, 'Learning', ARRAY['programming', 'react']);
