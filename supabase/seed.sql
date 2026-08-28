insert into moodly_emotions (name, emoji, category) values
('Happy', '😊', 'Positive'), ('Calm', '😌', 'Positive'), ('Excited', '', 'Positive'),
('Loved', '🥰', 'Positive'), ('Confident', '😎', 'Positive'), ('Good', '🙂', 'Positive'),
('Neutral', '😐', 'Neutral'), ('Sad', '', 'Negative'), ('Worried', '', 'Negative'),
('Angry', '', 'Negative'), ('Disappointed', '', 'Negative'), ('Tired', '😴', 'Negative'),
('Anxious', '😰', 'Negative'), ('Stressed', '😫', 'Negative'), ('Relaxed', '🛋️', 'Positive'),
('Motivated', '', 'Positive'), ('Lonely', '', 'Negative'), ('Grateful', '', 'Positive'),
('Hopeful', '🌱', 'Positive'), ('Overwhelmed', '🌪️', 'Negative'), ('Energetic', '⚡', 'Positive'),
('Bored', '🥱', 'Neutral'), ('Proud', '🏆', 'Positive'), ('Confused', '❓', 'Neutral'),
('Frustrated', '😤', 'Negative') on conflict (name) do nothing;

insert into moodly_contexts (name) values
('Work'), ('University'), ('Study'), ('Family'), ('Friends'), ('Relationships'),
('Sleep'), ('Exercise'), ('Food'), ('Money'), ('Weather'), ('Social Media'), ('Personal'), ('Other')
on conflict (name) do nothing;

insert into moodly_activities (name) values
('Exercise'), ('Studying'), ('Reading'), ('Meditation'), ('Socializing'),
('Working'), ('Sleeping Well'), ('Outdoor Time'), ('Hobbies'), ('Gaming'), ('Watching TV')
on conflict (name) do nothing;
