int removeDuplicates(int* nums, int numsSize) {
    // 1. 处理边界情况：如果长度 <= 2，直接保留，不用删
    if (numsSize <= 2) {
        return numsSize;
    }

    // 2. 慢指针 k 从 2 开始（因为前两个位置肯定合法）
    int k = 2; 

    // 3. 快指针 i 从 2 开始遍历
    for (int i = 2; i < numsSize; i++) {
        // 核心逻辑：检查是否和"结果数组"倒数第二个位置的值相同
        // 注意这里是比较 nums[k-2]，而不是 nums[i-2]
        if (nums[i] != nums[k-2]) {
            nums[k] = nums[i];
            k++;
        }
    }

    return k;
}