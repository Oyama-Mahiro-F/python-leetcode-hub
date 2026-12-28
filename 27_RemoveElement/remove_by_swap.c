int removeElement(int* nums, int numsSize, int val) {
    int left = 0;
    int right = numsSize; // right 指向数组的"边界外"（也就是当前长度）

    while (left < right) {
        if (nums[left] == val) {
            // 1. 发现 nums[left] 是要删的元素（坏砖）
            // 2. 直接拿数组最后一个元素 (nums[right-1]) 覆盖它
            nums[left] = nums[right - 1];
            
            // 3. 数组长度减 1（因为刚才那个末尾元素已经被搬走了，或者说没用了）
            right--;
            
            // 【注意】这里 left 并没有 ++
            // 为什么？因为你刚从末尾搬过来的那个数字，可能也是 val（坏砖）！
            // 所以下一轮循环，left 还在原地，我们要再检查一遍这个新搬来的数字。
            
        } else {
            // 如果 nums[left] 是好砖，不需要动，检查下一块
            left++;
        }
    }
    // right（或者 left）此时就是新数组的长度
    return left; 
}