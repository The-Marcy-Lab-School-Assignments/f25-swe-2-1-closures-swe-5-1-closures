# Short Responses

For this short response assignment, aim to write a response with the following qualities (your instructor will give you feedback on these areas):
- [] Addresses all parts of the prompt
- [] Accurately uses relevant technical terminology
- [] Is free of grammar and spelling mistakes (double check with grammarly!)
- [] Uses markdown to enhance readability (preview in VS Code with Command/Control + Shift + V)
- [] Is easy to comprehend

For each prompt below, write your response in the space provided. Aim to answer each prompt in 2-5 concise sentences. Make sure to preview your markdown to check how it is rendered before submitting.

## Question 1

### Prompt 1

What are the core principles of encapsulation in object-oriented programming?

### Response 1

The core principles of encapsulation are to combine the **data** and **features** of our program by adding them both to an **object**. This can be done using **key value pairs** as well as **methods**, which can be made by declaring functions. This achieves **the separation of concerns**, as the features of our program are seperate from our data and functionality since they are now stored in an object.

---

## Question 2

### Prompt 2

The code snippet below is an example of a **closure**.

```js
const multiplyNumsBy = (nums, multiplier) => {
  return nums.map((num) => num * multiplier);
};

const multiplesOfFive = multiplyNumsBy([1,2,3,4], 5); // [5, 10, 15, 20]
```

First, define what a **closure** is in your own words and then explain how this example includes a closure.

### Response 2

A closure is when a function nested inside another function uses the same references or variables from said outer function. The nested inner function in this example is the callback function inside of the `.map()` invocation, which references the `multiplier` parameter in the declaration of `multiplyNumsBy`.

---

## Question 3

### Prompt 3

Consider the code snippet below showing a factory function for creating animal objects. The `makeNoise` method is not working as intended:

```js
const makeAnimal = (name, species, sound) => {
  const animal = {
    name: name,
    species: species,
    makeNoise: () => {
      console.log(`${this.name} the ${this.species} says ${sound}`)
    }
  }
  return animal;
}

const betty = makeAnimal('betty', 'cat', 'meow');
betty.makeNoise(); // undefined the undefined says meow

const bugs = makeAnimal('bugs', 'bunny', 'whatsup doc');
bugs.makeNoise(); // undefined the undefined says meow says whatsup doc
```

First, define the `this` keyword.

Then, explain why the `makeNoise` method is not working (why are `this.name` and `this.species` returning `undefined`?).

Finally, update the code snippet above to fix it.

### Response 3

The `this` keyword in JavaScript refers to the **object** that the **method** is being invoked on. In the above example, `this` would be referring to the `animal` object that holds the `makeNoise` method. The reason `this.name` and `this.species` are returning `undefined` is because of the syntax of the `makeNoise` method, as it was declared with an arrow function, making `this` use its global scope which would be `undefined`. To fix this code is simple:

```js
const makeAnimal = (name, species, sound) => {
    const animal = {
        name: name,
        species: species,
        makeNoise() {
            console.log(`${this.name} the ${this.species} says ${sound}`)
        }
    }
    return animal;
}

const betty = makeAnimal('betty', 'cat', 'meow');
betty.makeNoise(); // betty the cat says meow

const bugs = makeAnimal('bugs', 'bunny', 'whatsup doc');
bugs.makeNoise(); // bugs the bunny says whatsup doc
```
As shown above, by refactoring the method to be declared with a function definition shorthand, `this` will now access the `animal` object instead of its global scope.
