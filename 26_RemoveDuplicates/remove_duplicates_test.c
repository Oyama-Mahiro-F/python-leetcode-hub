#include <stdio.h>

// ==========================================
// 核心算法：双指针法 
// ==========================================
int removeDuplicates(int* nums, int numsSize) {
    // 1. 特殊情况处理：空数组
    if (numsSize == 0) {
        return 0;
    }

    int k = 1; // 慢指针：从索引 1 开始
    
    // i 是快指针：从索引 1 开始遍历
    for(int i = 1; i < numsSize; i++) {
        // 如果当前数字跟前一个不一样，说明发现了新数字
        if(nums[i] != nums[i-1]){
            nums[k] = nums[i]; // 填入新数字
            k++;               // 慢指针移动
        }
    }
    return k; // 返回去重后的长度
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
    printf("]");
}

// ==========================================
// 测试运行器
// ==========================================
void runTest(int testId, int* nums, int numsSize, int expectedLen, int* expectedContent) {
    printf("--------------------------------------------------\n");
    printf("测试用例 %d:\n", testId);
    printf("原始数组: ");
    printArray(nums, numsSize);
    printf("\n");

    // 执行算法
    int newLen = removeDuplicates(nums, numsSize);

    printf(">>> 返回长度: %d (预期: %d)\n", newLen, expectedLen);
    printf(">>> 前k个元素: ");
    printArray(nums, newLen);
    
    // 验证结果
    int pass = 1;
    if (newLen != expectedLen) {
        pass = 0;
    } else {
        for (int i = 0; i < newLen; i++) {
            if (nums[i] != expectedContent[i]) {
                pass = 0;
                break;
            }
        }
    }

    if (pass) {
        printf("\n状态: ✅ 通过 (PASS)\n");
    } else {
        printf("\n状态: ❌ 失败 (FAIL)\n");
        printf("预期内容: ");
        printArray(expectedContent, expectedLen);
        printf("\n");
    }
    printf("--------------------------------------------------\n");
}

// ==========================================
// 主函数
// ==========================================
int main() {
    // Case 1: 标准情况 (LeetCode 示例 1)
    int arr1[] = {1, 1, 2};
    int exp1[] = {1, 2};
    runTest(1, arr1, 3, 2, exp1);

    // Case 2: 较长的重复序列 (LeetCode 示例 2)
    int arr2[] = {0, 0, 1, 1, 1, 2, 2, 3, 3, 4};
    int exp2[] = {0, 1, 2, 3, 4};
    runTest(2, arr2, 10, 5, exp2);

    // Case 3: 没有重复元素
    int arr3[] = {1, 2, 3, 4, 5};
    int exp3[] = {1, 2, 3, 4, 5};
    runTest(3, arr3, 5, 5, exp3);

    // Case 4: 所有元素都相同
    int arr4[] = {2, 2, 2, 2};
    int exp4[] = {2};
    runTest(4, arr4, 4, 1, exp4);

    // Case 5: 只有一个元素
    int arr5[] = {99};
    int exp5[] = {99};
    runTest(5, arr5, 1, 1, exp5);

    // Case 6: 空数组 (测试 Bug 修复)
    // 注意：传入 NULL 或空指针时，size 为 0
    int arr6[] = {}; 
    int exp6[] = {};
    runTest(6, arr6, 0, 0, exp6);

    return 0;
}