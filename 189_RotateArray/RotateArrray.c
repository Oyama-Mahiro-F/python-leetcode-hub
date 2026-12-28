'''
给定一个整数数组 nums，将数组中的元素向右轮转 k 个位置，其中 k 是非负数。
              
示例 1:

输入: nums = [1,2,3,4,5,6,7], k = 3
输出: [5,6,7,1,2,3,4]
解释:
向右轮转 1 步: [7,1,2,3,4,5,6]
向右轮转 2 步: [6,7,1,2,3,4,5]
向右轮转 3 步: [5,6,7,1,2,3,4]
示例 2:

输入：nums = [-1,-100,3,99], k = 2
输出：[3,99,-1,-100]
解释: 
向右轮转 1 步: [99,-1,-100,3]
向右轮转 2 步: [3,99,-1,-100]
'''
// 辅助函数：翻转数组中 left 到 right 的部分
void reverse(int* nums, int left, int right) {
    while (left < right) {
        int temp = nums[left];
        nums[left] = nums[right];
        nums[right] = temp;
        left++;
        right--;
    }
}

void rotate(int* nums, int numsSize, int k) {
    // 防止 k 超过数组长度，同时也防止 k=0 的情况
    k = k % numsSize;
    if (k == 0) return;

    // 1. 翻转全部
    reverse(nums, 0, numsSize - 1);
    
    // 2. 翻转前 k 个 (下标 0 到 k-1)
    reverse(nums, 0, k - 1);
    
    // 3. 翻转剩余部分 (下标 k 到 numsSize-1)
    reverse(nums, k, numsSize - 1);
}