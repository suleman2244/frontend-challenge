export default defineCachedEventHandler(async () => {
  return await withSafeErrorHandling(async () => {
    const storage = useStorage('storage');
    const galleryImages = await storage.getItem('/gallery/gallery-db.json');

    const [users, albums, posts, comments] = await Promise.all([
      $fetch('https://jsonplaceholder.typicode.com/users'),
      $fetch('https://jsonplaceholder.typicode.com/albums'),
      $fetch('https://jsonplaceholder.typicode.com/posts'),
      $fetch('https://jsonplaceholder.typicode.com/comments')
    ]);

    const albumsByUser = albums.reduce((acc, album) => {
      acc[album.userId] = (acc[album.userId] || 0) + 1;
      return acc;
    }, {});

    const postsByUser = posts.reduce((acc, post) => {
      acc[post.userId] = (acc[post.userId] || 0) + 1;
      return acc;
    }, {});

    const postOwner = {};
    posts.forEach(p => { postOwner[p.id] = p.userId });

    const commentsWithUser = comments.map(c => ({
      ...c,
      userId: postOwner[c.postId]
    }));

    const commentsByUser = commentsWithUser.reduce((acc, c) => {
      if (c.userId) {
        acc[c.userId] = (acc[c.userId] || 0) + 1;
      }
      return acc;
    }, {});

    const sortByUser = galleryImages.reduce((acc, img) => {
      const user = users.find((u) => u.id === img.userId);

      if (!user) return acc;

      if (!acc[img.userId]) {
        acc[img.userId] = {
          name: img.userName,
          photos: [],
          stats: {
            albums: albumsByUser[img.userId] || 0,
            posts: postsByUser[img.userId] || 0,
            comments: commentsByUser[img.userId] || 0
          }
        };
      }
      acc[img.userId].photos.push(img);
      return acc;
    }, {});

    return sortByUser;
  });
}, {
  maxAge: 60 * 60, // Cache for 1 hour
  name: 'gallery-data',
  getKey: () => 'all'
});
