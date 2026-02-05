<template>
  <AwesomeArticle>
    <h1>User Todo's</h1>
    
    <div class="filter-controls">
      <fieldset>
        <legend>Filter Status:</legend>
        <div class="control-group">
          <label>
            <input type="radio" name="status-filter" id="filter-all" checked />
            All
          </label>
          <label>
            <input type="radio" name="status-filter" id="filter-completed" />
            Completed
          </label>
          <label>
            <input type="radio" name="status-filter" id="filter-pending" />
            Pending
          </label>
        </div>
      </fieldset>

      <fieldset>
        <legend>Limit Items:</legend>
        <div class="control-group">
          <label>
            <input type="radio" name="limit-filter" id="limit-all" checked />
            All
          </label>
          <label>
            <input type="radio" name="limit-filter" id="limit-5" />
            5
          </label>
          <label>
            <input type="radio" name="limit-filter" id="limit-10" />
            10
          </label>
        </div>
      </fieldset>
    </div>

    <input type="radio" name="css-status" id="logic-filter-all" class="logic-radio" checked />
    <input type="radio" name="css-status" id="logic-filter-completed" class="logic-radio" />
    <input type="radio" name="css-status" id="logic-filter-pending" class="logic-radio" />

    <input type="radio" name="css-limit" id="logic-limit-all" class="logic-radio" checked />
    <input type="radio" name="css-limit" id="logic-limit-5" class="logic-radio" />
    <input type="radio" name="css-limit" id="logic-limit-10" class="logic-radio" />

    <!-- Sorting Logic -->
    <input type="radio" name="css-sort" id="logic-sort-default" class="logic-radio" checked />
    <input type="radio" name="css-sort" id="logic-sort-completed" class="logic-radio" />
    <input type="radio" name="css-sort" id="logic-sort-pending" class="logic-radio" />

    <!-- Bulk Actions Logic -->
    <input type="radio" name="css-action" id="logic-action-none" class="logic-radio" checked />
    <input type="radio" name="css-action" id="logic-check-all" class="logic-radio" />
    <input type="radio" name="css-action" id="logic-uncheck-all" class="logic-radio" />

    <div class="controls-ui">
      <div class="control-row">
        <span>Filter: </span>
        <label for="logic-filter-all" class="btn">All</label>
        <label for="logic-filter-completed" class="btn">Completed</label>
        <label for="logic-filter-pending" class="btn">Pending</label>
      </div>

      <div class="control-row">
        <span>Sort: </span>
        <label for="logic-sort-default" class="btn">Default</label>
        <label for="logic-sort-completed" class="btn">Completed First</label>
        <label for="logic-sort-pending" class="btn">Pending First</label>
      </div>
      
      <div class="control-row">
        <span>Limit: </span>
        <label for="logic-limit-all" class="btn">All</label>
        <label for="logic-limit-5" class="btn">5</label>
        <label for="logic-limit-10" class="btn">10</label>
      </div>

      <div class="control-row">
        <span>Actions: </span>
        <label for="logic-check-all" class="btn action-btn">Check All</label>
        <label for="logic-uncheck-all" class="btn action-btn">Uncheck All</label>
        <label for="logic-action-none" class="btn action-btn" style="font-size: 0.8em; color: #666;">(Reset)</label>
      </div>
    </div>

    <ul class="todo-list">
      <li 
        v-for="todo in todos" 
        :key="todo.id" 
        :class="todo.completed ? 'completed' : 'pending'"
      >
        <label class="todo-label">
          <input type="checkbox" :checked="todo.completed" class="native-cb" /> 
           <span class="custom-cb"></span>
           {{ todo.title }}
        </label>
      </li>
    </ul>

  </AwesomeArticle>
</template>

<script setup>
const route = useRoute();

const { data: todos } = useAsyncData(() =>
  fetch(
    `https://jsonplaceholder.typicode.com/users/${route.params.id}/todos`
  ).then((res) => res.json())
);
</script>
