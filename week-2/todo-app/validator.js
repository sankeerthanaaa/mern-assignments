//validator.js-Input validation

// 1. Validate task title (not empty, min 3 chars)
function validateTitle(title){
  if(!title || title.length<3){
    return false;
  }
  return true;
}

// 2. Validate priority (must be: low, medium, high)
function validatePriority(priority){
  if(priority==="low"||priority==="medium"||priority==="high"){
    return true;
  }
  return false;
}

// 3. Validate due date (must be future date)
function validateDueDate(date){
  const today=new Date();
  const due=new Date(date);
  if(due>today){
    return true;
  }
  return false;
}

export{validateTitle,validatePriority,validateDueDate};
