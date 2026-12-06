export type Resource = {
  channelName: string;
  channelLink: string;
  playlistId: string;
  topics: string[];
  summary: string;
};

export const resources: Resource[] = [
  {
    channelName: 'Coding Garden with CJ',
    channelLink: 'https://www.youtube.com/channel/UCLNgu_OupwoeESgtab33CCw/featured',
    playlistId: 'PLM_i0obccy3sZGzZdpEtxPcR1iPIV0taQ',
    topics: ['JS', 'Algorithms', 'Frameworks', 'Fundamentals', 'Web Development'],
    summary:
      'CJ is a Senior Engineer that has built a community of developers focused on learning and growing. His channel has numerous playlists that range from algorithm practice and big O to beginner full stack application building. This channel is a wealth of knowledge and is definitely worth a watch, like and subscribe!',
  },
  {
    channelName: 'Traversy Media',
    channelLink: 'https://www.youtube.com/user/TechGuyWeb/featured',
    playlistId: 'PLillGF-RfqbYeckUaD1z6nviTp31GLTH8',
    topics: ['Languages', 'Crash Courses', 'Frameworks', 'Fundamentals', 'Web Development'],
    summary:
      'Brad Traversy has one of the most informative coding channels for beginner to intermediate developers I have come across. He covers nearly everything you could think about with regards to being a web developer, from fundamentals to frameworks to mental health as a programmer. I also have numerous Udemy courses from him, as I love his teaching style and the projects he builds are fun and look great.',
  },
  {
    channelName: 'Kevin Powell',
    channelLink: 'https://www.youtube.com/channel/UCJZv4d5rbIKd4QHMPkcABCw',
    playlistId: 'PL4-IK0AVhVjMI45H5E9oE47wj-7AZLNnK',
    topics: ['HTML5', 'CSS3', 'Pre-processors', 'Fundamentals', 'Web Development'],
    summary:
      'Kevin Powell’s channel is an amazing wealth of knowledge regarding styling and front-end design and development. He covers the basics as well as doing deep dives into some really cool tricks and tips. Anyone looking to step up their front-end game will love the content on his channel. I refer everyone to his channel when they ask where to find resources for CSS and front-end.',
  },
  {
    channelName: 'Multimedia Tutorials',
    channelLink: 'https://www.youtube.com/channel/UCzyuZJ8zZ-Lhfnz41DG5qLw',
    playlistId: 'PL0eyrZgxdwhwBToawjm9faF1ixePexft-',
    topics: ['Fundamentals', 'C#', 'JS', 'PHP', 'Development'],
    summary:
      'On mmtuts, you will find a vast amount of videos centered around beginners in PHP, JavaScript, C#, and some game creation content as well. While the majority is tutorials, there are also vlogs, live streams, reviews, and spotlights on indie game developers. The explanations are clear and simple, and they cover why things are done the way they are.',
  },
  {
    channelName: 'Dev Ed (developedbyed)',
    channelLink: 'https://www.youtube.com/channel/UClb90NQQcskPUGDIXsQEz5Q',
    // The channel's uploads playlist (channel ID with UC changed to UU), so it always shows current videos.
    playlistId: 'UUlb90NQQcskPUGDIXsQEz5Q',
    topics: ['HTML5', 'CSS3', 'JS', 'Tools', 'Development'],
    summary:
      'On Dev Ed, you can find a variety of videos from creating video games in Unity to writing Node.js applications. He has a lot of great content on styling and front-end related things in addition to tutorials on tools like Figma. If you enjoy a fun personality and teaching style, give this channel a peek. He is humorous and knowledgeable and has great presentation.',
  },
  {
    channelName: 'Techsith Tutorials',
    channelLink: 'https://www.youtube.com/channel/UCbGZKLIHpox2l0whz6_RYyg',
    playlistId: 'PL7pEw9n3GkoV32XrIcbXCk9JscSfyEobX',
    topics: ['JS', 'React', 'Node', 'Interview Prep', 'Angular'],
    summary:
      'On Techsith Tutorials, you will find a great collection of content focused on understanding and reviewing your knowledge of JavaScript, interview prep, and React, with some videos on Node and Angular as well. He has a series of mock interviews with viewers, and some nice explanations of array methods and data structures.',
  },
  {
    channelName: 'DesignCourse',
    channelLink: 'https://www.youtube.com/channel/UCVyRiMvfUNMA1UPlDPzG5Ow',
    playlistId: 'PL0lNJEnwfVVM80SBgWyC_1DQqyBYfiXeF',
    topics: ['CSS', 'UI / UX', 'Crash Courses', 'Web Development', 'Live Streams'],
    summary:
      'On DesignCourse, Gary Simon covers a variety of development and design topics, frameworks, and tools. He does a biweekly design review live stream that critiques designs viewers submit and gives advice on how to improve them. With numerous tutorials on various libraries and frameworks, you can lose yourself in his content for hours.',
  },
  {
    channelName: 'Kent C. Dodds',
    channelLink: 'https://www.youtube.com/channel/UCz-BYvuntVRt_VpfR6FKXJw',
    playlistId: 'PLV5CVI1eNcJgJCEkMlsqXea6OIF_uV_ub',
    topics: ['React', 'Testing', 'JS', 'Web Development', 'Live Streams'],
    summary:
      'On Kent Dodds’ channel, you will find videos on JavaScript related topics and testing. He also does fairly regular live streams and workshops, and he writes and maintains numerous npm modules. If you have any questions or curiosity about testing, definitely give this channel a watch.',
  },
];
