const recipesDiv = document.getElementById('recipes');
fetch('https://dummyjson.com/recipes')
    .then(value => value.json())
    .then(recipesObject => {
        const {recipes} = recipesObject;
        console.log(recipes);

        for (const recipe of recipes) {
            const div = document.createElement('div');
            div.classList.add('recipe-container');

            const title = document.createElement('h2');
            title.innerText = recipe.name;

            const divWithInfo = document.createElement('div');
            divWithInfo.innerHTML = `
                <p><strong>ID:</strong> ${recipe.id}</p>
                <p><strong>Prep Time:</strong> ${recipe.prepTimeMinutes} minutes</p>
                <p><strong>Cook Time:</strong> ${recipe.cookTimeMinutes} minutes</p>
                <p><strong>Servings:</strong> ${recipe.servings}</p>
                <p><strong>Difficulty:</strong> ${recipe.difficulty}</p>
                <p><strong>Cuisine:</strong> ${recipe.cuisine}</p>
                <p><strong>Calories per Serving:</strong> ${recipe.caloriesPerServing}</p>
                <p><strong>Rating:</strong> ${recipe.rating} (${recipe.reviewCount} reviews)</p>
                <p><strong>User ID:</strong> ${recipe.userId}</p>
                <p><strong>Tags:</strong> ${recipe.tags.join(', ')}</p>
                <p><strong>Meal Type:</strong> ${recipe.mealType.join(', ')}</p>
            `;

            const img = document.createElement('img');
            img.src = recipe.image;
            img.alt = recipe.name;

            const ingredientsHeader = document.createElement('h3');
            ingredientsHeader.innerText = 'Ingredients';

            const ingredientsUl = document.createElement('ul');
            for (const ingredient of recipe.ingredients) {
                const li = document.createElement('li');
                li.innerText = ingredient;
                ingredientsUl.appendChild(li);
            }

            const instructionsHeader = document.createElement('h3');
            instructionsHeader.innerText = 'Instructions';

            const instructionsOl = document.createElement('ol');
            for (const instruction of recipe.instructions) {
                const li = document.createElement('li');
                li.innerText = instruction;
                instructionsOl.appendChild(li);
            }

            div.append(title, divWithInfo, img, ingredientsHeader, ingredientsUl, instructionsHeader, instructionsOl);
            recipesDiv.appendChild(div);
        }

    });