int removeElement(int* nums, int numsSize, int val) {
    // left 就是"慢指针"（管理员）
    // 它的作用：始终指向"新数组"的下一个待填入位置
    int left = 0; 
    
    // right 就是"快指针"（侦察兵）
    // 它的作用：遍历数组，检查每一个元素
    for (int right = 0; right < numsSize; right++) {
        
        // 核心判断：只有当快指针发现"不是要删除的元素"时
        if (nums[right] != val) {
            
            // 动作1：覆盖（搬运）
            // 把 right 指向的好元素，抄写到 left 指向的位置
            nums[left] = nums[right];
            
            // 动作2：慢指针前移
            // 表示这个位置填好了，准备填下一个
            left++;
        }
        
        // 如果 nums[right] == val：
        // if 里的语句不执行，right 继续 ++
        // 相当于直接跳过了这个元素（left 原地不动，等待下一个好元素覆盖这里）
    }
    
    // left 的数值正好等于新数组的长度
    return left;
}