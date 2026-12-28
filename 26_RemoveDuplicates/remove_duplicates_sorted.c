int removeDuplicates(int* nums, int numsSize) {
    // 【修复】必须处理空数组的情况
    if (numsSize == 0) {
        return 0;
    }

    int k = 1; // 慢指针：从索引 1 开始（默认保留第 0 个）
    
    // i 是快指针：从索引 1 开始遍历
    for(int i = 1; i < numsSize; i++) { // 写 i < numsSize 比 i <= numsSize-1 更通用
        // 核心逻辑：如果当前数字跟前一个不一样，说明发现了新数字
        if(nums[i] != nums[i-1]){
            nums[k] = nums[i]; // 把它搬到 k 的位置
            k++;               // k 只有在搬运了新数字后才移动
        }
    }
    return k;
}