const makeIdFunc = () => {
  let count = 0;
  const counter = () => {
    count++;
    return count;
  }
  return counter;
};

const makePasswordChecker = (correctPassword) => {
  let attempts = 0;

  const passwordCheck = (guess) => {
    if (attempts >= 3) {
      return "Account locked"
    }
    if (guess === correctPassword) {
      return true
    } else if (guess !== correctPassword) {
      attempts++;
      return false
    }
  }
  return passwordCheck;
};

const makeMultiplier = (multiplier) => {
  const multiplied = (arr) => {
    return arr.map(num => num * multiplier)
  }
  return multiplied;
};

const makeFilterByLength = (length) => {
  const filtered = (arr) => {
    return arr.filter(str => str.length <= length)
  }
  return filtered;
};

const makeGradeTracker = () => {
  const grades = [];
  return {
    addGrade(grade) {
      if (grade >= 0 && grade <= 100) {
        grades.push(grade)
        return true
      } else {
        return false
      }
    },
    getAverage() {
      if (grades.length === 0) {
        return 0
      }
      return grades.reduce((total, grade) => total + grade, 0) / grades.length
    },
  }
};

const makeShoppingList = () => {
  const items = [];
  return {
    getItems() {
      return itemsList = [...items]
    },
    addItem(item) {
      items.push(item)
      console.log(`${item} successfully added! Now you have ${items.length} item(s).`)
      return items.length
    },
    removeItem(item) {
      const i = items.indexOf(item)
      if (i === -1) {
        console.log(`${item} not found.`)
        return false
      } else {
        items.splice(i, 1)
        console.log(`${item} successfully removed. You now have ${items.length} item(s).`)
        return true
      }
    }
  }
};

module.exports = {
  makeIdFunc,
  makePasswordChecker,
  makeMultiplier,
  makeFilterByLength,
  makeGradeTracker,
  makeShoppingList,
};
