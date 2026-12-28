#include <stdio.h>

// ==========================================
// 核心算法：快慢指针法 (Method 1)
// ==========================================
int removeElement(int* nums, int numsSize, int val) {
    int k = 0; // 慢指针：指向新数组的下一个存放位置
    
    // i 是快指针：负责遍历整个数组
    for (int i = 0; i < numsSize; i++) {
        // 如果当前数字不是我们要删的
        if (nums[i] != val) {
            // 把它搬运到 k 的位置
            nums[k] = nums[i];
            // k 向前移动一格
            k++;
        }
        // 如果 nums[i] == val，快指针直接跳过，慢指针不动
    }
    
    return k; // 返回新数组的有效长度
}

// ==========================================
// 辅助函数：打印数组
// ==========================================
void printArray(int* nums, int size) {
    printf("[");
    for (int i = 0; i < size; i++) {
        printf("%d", nums[i]);
        if (i < size - 1) {
            printf(", ");
        }
    }
    printf("]\n");
}

// ==========================================
// 测试运行器
// ==========================================
void runTest(int testId, int* nums, int numsSize, int val) {
    printf("--------------------------------------------------\n");
    printf("测试用例 %d:\n", testId);
    printf("原始数组: ");
    printArray(nums, numsSize);
    printf("移除目标: %d\n", val);

    // 执行算法
    int newLen = removeElement(nums, numsSize, val);

    printf(">>> 返回长度: %d\n", newLen);
    printf(">>> 修改后的数组(前k位): ");
    printArray(nums, newLen); 
    
    // 验证逻辑：只看前 newLen 个元素是否干净
    int isClean = 1;
    for(int i=0; i<newLen; i++) {
        if(nums[i] == val) isClean = 0;
    }
    
    if (isClean) {
        printf("状态: 通过 (PASS)\n");
    } else {
        printf("状态: 失败 (FAIL) - 结果中仍包含 val\n");
    }
    printf("--------------------------------------------------\n");
}

// ==========================================
// 主函数
// ==========================================
int main() {
    // 测试用例 1: LeetCode 示例 1
    int arr1[] = {3, 2, 2, 3};
    runTest(1, arr1, 4, 3);

    // 测试用例 2: LeetCode 示例 2
    int arr2[] = {0, 1, 2, 2, 3, 0, 4, 2};
    runTest(2, arr2, 8, 2);

    // 测试用例 3: 没有任何元素需要移除
    int arr3[] = {1, 2, 3, 4, 5};
    runTest(3, arr3, 5, 99); // 删一个不存在的数

    // 测试用例 4: 所有元素都需要移除
    int arr4[] = {1, 1, 1};
    runTest(4, arr4, 3, 1);

    // 测试用例 5: 只有一个元素且需要移除
    int arr5[] = {7};
    runTest(5, arr5, 1, 7);

    return 0;
}