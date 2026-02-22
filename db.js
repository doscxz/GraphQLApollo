module.exports = {
  todos: [
    {
      id: 1,
      title: 'Learn GraphQL',
      description: 'Master the basics of GraphQL',
      completed: false,
      userId: 1,
      comments: [
        {
          id: 1,
          content: 'This is a comment',
          userId: 1,
        },
        {
          id: 2,
          content: 'This is another comment',
          userId: 2,
        },
        {
          id: 3,
          content: 'This is a third comment',
          userId: 3,
        },
      ],
    },
    {
      id: 2,
      title: 'Build a GraphQL API',
      description: 'Design and implement a GraphQL API',
      completed: true,
      userId: 2,
      comments: [
        {
          id: 4,
          content: 'This is a fourth comment',
          userId: 1,
        },
        {
          id: 5,
          content: 'This is a fifth comment',
          userId: 5,
        },
      ],
    },
    {
      id: 3,
      title: 'Deploy the API',
      description: 'Deploy the GraphQL API to production',
      completed: false,
      userId: 1,
    },
    {
      id: 4,
      title: 'Integrate with other services',
      description: 'Integrate with other services like databases',
      completed: true,
      userId: 3,
    },
    {
      id: 5,
      title: 'Monitor and maintain the API',
      description: 'Monitor and maintain the GraphQL API',
      completed: false,
      userId: 4,
    },
  ],
  users: [
    {
      id: 1,
      name: 'John Doe',
      email: 'john@example.com',
      password: 'password123',
      role: 'admin',
      todos: [1, 3],
    },
    {
      id: 2,
      name: 'Jane Smith',
      email: 'jane@example.com',
      password: 'password456',
      role: 'user',
      todos: [2],
    },
    {
      id: 3,
      name: 'Bob Johnson',
      email: 'bob@example.com',
      password: 'password789',
      role: 'user',
      todos: [4],
    },
    {
      id: 4,
      name: 'Alice Lee',
      email: 'alice@example.com',
      password: 'password101112',
      role: 'user',
      todos: [5],
    },
    {
      id: 5,
      name: 'Charlie Brown',
      email: 'charlie@example.com',
      password: 'password131415',
      role: 'user',
    },
  ],
};
