-- ROOMMATE OS - SUPABASE SCHEMA
-- A complete, production-ready schema for the Roommate OS backend.

-- ENUMS
CREATE TYPE pet_type AS ENUM ('Pixel Cat', 'Chaos Dog', 'Tiny Dragon', 'Sleepy Panda', 'Robot Hamster');
CREATE TYPE pet_state AS ENUM ('Happy', 'Excited', 'Hungry', 'Sleepy', 'Sad', 'Angry');
CREATE TYPE pet_stage AS ENUM ('Baby', 'Teen', 'Adult', 'Legendary');
CREATE TYPE quest_category AS ENUM ('Kitchen', 'Bathroom', 'Laundry', 'Shopping', 'Bills', 'Community');
CREATE TYPE quest_difficulty AS ENUM ('Easy', 'Medium', 'Hard', 'Boss');
CREATE TYPE quest_status AS ENUM ('Available', 'In Progress', 'Completed', 'Expired', 'Missed');
CREATE TYPE memory_type AS ENUM ('Photo', 'Video', 'Voice Note', 'Text', 'House Event');
CREATE TYPE mood_type AS ENUM ('Angry', 'Confused', 'Neutral', 'Happy', 'Excited');
CREATE TYPE complaint_severity AS ENUM ('Low', 'Medium', 'High', 'Critical');

-- 1. USERS & HOUSES
CREATE TABLE houses (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL,
    theme TEXT NOT NULL DEFAULT 'Balanced',
    level INTEGER NOT NULL DEFAULT 1,
    xp INTEGER NOT NULL DEFAULT 0,
    coins INTEGER NOT NULL DEFAULT 0,
    health INTEGER NOT NULL DEFAULT 100,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc', now())
);

CREATE TABLE profiles (
    id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
    house_id UUID REFERENCES houses(id) ON DELETE SET NULL,
    full_name TEXT NOT NULL,
    avatar_seed TEXT NOT NULL,
    role TEXT NOT NULL DEFAULT 'Member', -- 'Owner', 'Admin', 'Member'
    total_xp INTEGER NOT NULL DEFAULT 0,
    coins INTEGER NOT NULL DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc', now())
);

-- 2. PET SYSTEM
CREATE TABLE house_pets (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    house_id UUID REFERENCES houses(id) ON DELETE CASCADE,
    name TEXT NOT NULL,
    type pet_type NOT NULL,
    stage pet_stage NOT NULL DEFAULT 'Baby',
    mood pet_state NOT NULL DEFAULT 'Happy',
    energy INTEGER NOT NULL DEFAULT 100,
    happiness INTEGER NOT NULL DEFAULT 100,
    level INTEGER NOT NULL DEFAULT 1,
    streak INTEGER NOT NULL DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc', now())
);

-- 3. QUESTS & CHORES
CREATE TABLE quests (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    house_id UUID REFERENCES houses(id) ON DELETE CASCADE,
    title TEXT NOT NULL,
    description TEXT,
    category quest_category NOT NULL,
    difficulty quest_difficulty NOT NULL,
    reward_xp INTEGER NOT NULL,
    reward_coins INTEGER NOT NULL,
    status quest_status NOT NULL DEFAULT 'Available',
    due_time TIMESTAMP WITH TIME ZONE,
    assigned_to UUID REFERENCES profiles(id) ON DELETE SET NULL,
    created_by UUID REFERENCES profiles(id) ON DELETE SET NULL,
    completed_at TIMESTAMP WITH TIME ZONE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc', now())
);

-- 4. FRIDGE TRACKER & FOOD CRIMES
CREATE TABLE fridge_items (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    house_id UUID REFERENCES houses(id) ON DELETE CASCADE,
    name TEXT NOT NULL,
    category TEXT NOT NULL, -- 'Milk', 'Eggs', 'Vegetables', etc.
    emoji TEXT NOT NULL,
    owner_id UUID REFERENCES profiles(id) ON DELETE SET NULL, -- Null if shared
    is_shared BOOLEAN NOT NULL DEFAULT false,
    expiry_date DATE,
    quantity TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc', now())
);

CREATE TABLE food_crimes (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    house_id UUID REFERENCES houses(id) ON DELETE CASCADE,
    item_name TEXT NOT NULL,
    reporter_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
    suspect_id UUID REFERENCES profiles(id) ON DELETE SET NULL,
    suspect_probability INTEGER, -- AI/Humorous probability
    status TEXT NOT NULL DEFAULT 'Open',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc', now())
);

-- 5. MEMORY VAULT & SOCIAL FEED
CREATE TABLE memories (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    house_id UUID REFERENCES houses(id) ON DELETE CASCADE,
    creator_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
    type memory_type NOT NULL,
    title TEXT,
    content TEXT NOT NULL, -- URL for media or text content
    is_pinned BOOLEAN NOT NULL DEFAULT false,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc', now())
);

CREATE TABLE feed_posts (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    house_id UUID REFERENCES houses(id) ON DELETE CASCADE,
    author_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
    content TEXT NOT NULL,
    media_url TEXT,
    post_type TEXT NOT NULL DEFAULT 'Status', -- 'Status', 'Poll', 'Event_Recap'
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc', now())
);

CREATE TABLE post_likes (
    post_id UUID REFERENCES feed_posts(id) ON DELETE CASCADE,
    user_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
    PRIMARY KEY (post_id, user_id)
);

CREATE TABLE post_comments (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    post_id UUID REFERENCES feed_posts(id) ON DELETE CASCADE,
    author_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
    content TEXT NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc', now())
);

-- 6. HOUSE MOOD CENTER
CREATE TABLE mood_logs (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    house_id UUID REFERENCES houses(id) ON DELETE CASCADE,
    user_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
    mood mood_type NOT NULL,
    note TEXT,
    logged_date DATE NOT NULL DEFAULT CURRENT_DATE,
    UNIQUE(user_id, logged_date)
);

CREATE TABLE mood_summaries (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    house_id UUID REFERENCES houses(id) ON DELETE CASCADE,
    summary_type TEXT NOT NULL, -- 'Weekly', 'Monthly'
    ai_content TEXT NOT NULL,
    period_start DATE NOT NULL,
    period_end DATE NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc', now())
);

-- 7. HOUSE ORACLE (Anonymous Complaints)
CREATE TABLE oracle_complaints (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    house_id UUID REFERENCES houses(id) ON DELETE CASCADE,
    category TEXT NOT NULL,
    severity complaint_severity NOT NULL,
    impact TEXT,
    raw_input TEXT NOT NULL,
    ai_rewrite TEXT NOT NULL, -- The diplomatic version
    status TEXT NOT NULL DEFAULT 'Active',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc', now())
);

-- 8. ACHIEVEMENTS
CREATE TABLE achievement_definitions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    title TEXT NOT NULL,
    description TEXT NOT NULL,
    icon TEXT NOT NULL,
    tier TEXT NOT NULL, -- 'Bronze', 'Silver', 'Gold', 'Platinum'
    reward_xp INTEGER NOT NULL,
    reward_coins INTEGER NOT NULL
);

CREATE TABLE user_achievements (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
    achievement_id UUID REFERENCES achievement_definitions(id) ON DELETE CASCADE,
    unlocked_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc', now()),
    UNIQUE(user_id, achievement_id)
);

-- 9. ELECTIONS & GOVERNANCE
CREATE TABLE elections (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    house_id UUID REFERENCES houses(id) ON DELETE CASCADE,
    category TEXT NOT NULL, -- 'Best Cook', 'Most Chaotic', 'Microwave Purchase'
    description TEXT,
    status TEXT NOT NULL DEFAULT 'Active',
    ends_at TIMESTAMP WITH TIME ZONE NOT NULL,
    winner_id UUID REFERENCES profiles(id) ON DELETE SET NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc', now())
);

CREATE TABLE election_votes (
    election_id UUID REFERENCES elections(id) ON DELETE CASCADE,
    voter_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
    nominee_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
    PRIMARY KEY (election_id, voter_id)
);

-- 10. EVENTS SYSTEM
CREATE TABLE house_events (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    house_id UUID REFERENCES houses(id) ON DELETE CASCADE,
    creator_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
    title TEXT NOT NULL,
    type TEXT NOT NULL, -- 'Movie Night', 'Party', 'Cleaning Day'
    event_date TIMESTAMP WITH TIME ZONE NOT NULL,
    description TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc', now())
);

CREATE TABLE event_rsvps (
    event_id UUID REFERENCES house_events(id) ON DELETE CASCADE,
    user_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
    status TEXT NOT NULL, -- 'Going', 'Maybe', 'Declined'
    PRIMARY KEY (event_id, user_id)
);

-- 11. RENT & BILLS
CREATE TABLE bills (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    house_id UUID REFERENCES houses(id) ON DELETE CASCADE,
    creator_id UUID REFERENCES profiles(id) ON DELETE SET NULL,
    title TEXT NOT NULL,
    category TEXT NOT NULL, -- 'Rent', 'Electricity', 'Internet', 'Groceries'
    amount DECIMAL(10, 2) NOT NULL,
    due_date DATE NOT NULL,
    status TEXT NOT NULL DEFAULT 'Pending',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc', now())
);

CREATE TABLE bill_splits (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    bill_id UUID REFERENCES bills(id) ON DELETE CASCADE,
    user_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
    amount DECIMAL(10, 2) NOT NULL,
    status TEXT NOT NULL DEFAULT 'Unpaid', -- 'Unpaid', 'Paid'
    paid_at TIMESTAMP WITH TIME ZONE,
    UNIQUE(bill_id, user_id)
);

-- SECURITY: ROW LEVEL SECURITY (RLS) POLICIES
-- Enable RLS on all tables
ALTER TABLE houses ENABLE ROW LEVEL SECURITY;
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE house_pets ENABLE ROW LEVEL SECURITY;
ALTER TABLE quests ENABLE ROW LEVEL SECURITY;
ALTER TABLE fridge_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE feed_posts ENABLE ROW LEVEL SECURITY;
ALTER TABLE bills ENABLE ROW LEVEL SECURITY;

-- Example generic policy: Users can only see data belonging to their house
CREATE POLICY "Users view house data" ON houses FOR SELECT USING (id IN (SELECT house_id FROM profiles WHERE id = auth.uid()));
CREATE POLICY "Users view roommates" ON profiles FOR SELECT USING (house_id IN (SELECT house_id FROM profiles WHERE id = auth.uid()));
CREATE POLICY "Users view house quests" ON quests FOR SELECT USING (house_id IN (SELECT house_id FROM profiles WHERE id = auth.uid()));

-- REALTIME
-- Set up realtime publications for immediate game state updates
begin;
  drop publication if exists supabase_realtime;
  create publication supabase_realtime;
commit;
alter publication supabase_realtime add table quests, houses, house_pets, feed_posts, oracle_complaints, mood_logs;
