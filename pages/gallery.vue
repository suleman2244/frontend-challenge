<template>
  <div>
    <h2>Gallery</h2>
    <div v-if="pending">Loading…</div>
    <div v-else-if="error">Error loading images: {{ error.message }}</div>
    <div v-else>
      <div
        v-if="Object.keys(images).length !== 0"
        v-for="(userGallery, userId) in images"
        :key="userId"
      >
        <hr />
        <h2>{{ userGallery.name }}</h2>
        <p>Albums: {{ userGallery.stats.albums }}</p>
        <p>Posts: {{ userGallery.stats.posts }}</p>
        <p>Comments: {{ userGallery.stats.comments }}</p>
        <div class="gallery">
          <template v-for="img in userGallery.photos" :key="img.id">
            <img :src="img.picture" :alt="img.title" class="photo" loading="lazy" decoding="async" />
          </template>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
const {
  data: images,
  pending,
  error,
} = await useFetch('/api/gallery', { lazy: true });

if (error.value) {
  console.error('Failed to load images:', error.value);
}
</script>

<style scoped>
.gallery {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 1svw;
}
.img-gallery {
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.photo {
  max-width: 100%;
  height: auto;
  object-fit: cover;
}
</style>


