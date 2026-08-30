

/**
 * 1. Reverse a String
 *
 * @param {string} str
 * @return {string}
 */
function reverseString(str) {
    return str.split("").reverse().join("");
}


/**
 * 2. Find Maximum
 *
 * @param {number[]} nums
 * @return {number}
 */
function findMax(nums) {
    let max = nums[0];

    for (let i = 1; i < nums.length; i++) {
        if (nums[i] > max) {
            max = nums[i];
        }
    }

    return max;
}


/**
 * 3. Check for Palindrome
 *
 * @param {string} str
 * @return {boolean}
 */
function isPalindrome(str) {
    return str === str.split("").reverse().join("");
}


/**
 * 4. Sum Array Elements
 *
 * @param {number[]} nums
 * @return {number}
 */
function sumArray(nums) {
    let sum = 0;

    for (let i = 0; i < nums.length; i++) {
        sum += nums[i];
    }

    return sum;
}


/**
 * 5. Count Vowels
 *
 * @param {string} str
 * @return {number}
 */
function countVowels(str) {
    let count = 0;
    const vowels = "aeiou";

    for (let char of str.toLowerCase()) {
        if (vowels.includes(char)) {
            count++;
        }
    }

    return count;
}


/**
 * 6. Two Sum
 *
 * @param {number[]} nums
 * @param {number} target
 * @return {number[]}
 */
function twoSum(nums, target) {
    const map = new Map();

    for (let i = 0; i < nums.length; i++) {
        const complement = target - nums[i];

        if (map.has(complement)) {
            return [map.get(complement), i];
        }

        map.set(nums[i], i);
    }

    return [];
}


/**
 * 7. Flatten a Nested Array
 *
 * @param {Array} arr
 * @return {Array}
 */
function flattenArray(arr) {
    const result = [];

    for (let item of arr) {
        if (Array.isArray(item)) {
            result.push(...flattenArray(item));
        } else {
            result.push(item);
        }
    }

    return result;
}


/**
 * 8. Group Anagrams
 *
 * @param {string[]} strs
 * @return {string[][]}
 */
function groupAnagrams(strs) {
    const groups = new Map();

    for (let str of strs) {
        const key = str.split("").sort().join("");

        if (!groups.has(key)) {
            groups.set(key, []);
        }

        groups.get(key).push(str);
    }

    return Array.from(groups.values());
}


/**
 * 9. Longest Substring Without Repeating Characters
 *
 * @param {string} s
 * @return {number}
 */
function lengthOfLongestSubstring(s) {
    const characters = new Set();

    let left = 0;
    let maxLength = 0;

    for (let right = 0; right < s.length; right++) {
        while (characters.has(s[right])) {
            characters.delete(s[left]);
            left++;
        }

        characters.add(s[right]);

        maxLength = Math.max(
            maxLength,
            right - left + 1
        );
    }

    return maxLength;
}


/**
 * 10. Deep Clone an Object
 *
 * @param {Object} obj
 * @return {Object}
 */
function deepClone(obj) {
    if (obj === null || typeof obj !== "object") {
        return obj;
    }

    if (Array.isArray(obj)) {
        return obj.map(item => deepClone(item));
    }

    const clonedObject = {};

    for (let key in obj) {
        if (Object.prototype.hasOwnProperty.call(obj, key)) {
            clonedObject[key] = deepClone(obj[key]);
        }
    }

    return clonedObject;
}

