<template>
  <nav class="navbar">
    <h2>Vue.JS</h2>
    <div class="nav-links">
      <RouterLink to="/">Home</RouterLink>
      <RouterLink to="/about">About</RouterLink>
      <RouterLink to="/projects">Projects</RouterLink>
    </div>
  </nav>
</template>

<style scoped>
.navbar {
  background-color: #11233f;
  border-radius: 8px;
  padding: 15px 40px;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.nav-links {
  display: flex;
  gap: 25px;
}

.nav-links a {
  color: #e2e8f0;
  text-decoration: none;
  font-size: 16px;
  transition: 0.3s;
  padding: 8px 12px;
  border-radius: 6px;
}

.router-link-active {
  background-color: #3b82f6;
  color: white !important;
}

h2{
  color: white;
  font-size: 24px;
  margin: 0;
  cursor: pointer;
}
</style>
