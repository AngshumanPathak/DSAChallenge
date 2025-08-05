function findDuplicate(nums) {
    const seen = new Set();
    
    for (let i = 0; i < nums.length; i++) {
        if (seen.has(nums[i])) {
            return true;  // Duplicate found
        }
        seen.add(nums[i]);
    }
    
    return false;  // No duplicates found
}

console.log(findDuplicate([1, 2, 3, 1, 4]));  // Should return true
console.log(findDuplicate([1, 2, 3, 4])); 