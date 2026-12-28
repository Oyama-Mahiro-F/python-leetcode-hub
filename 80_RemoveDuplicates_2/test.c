#include <stdio.h>

// ==========================================
// 核心算法：双指针法 (保留最多 K=2 位)
// ==========================================
int removeDuplicates(int* nums, int numsSize) {
    // 1. 边界处理：如果数组长度 <= 2，直接全部保留，不需要处理
    if (numsSize <= 2) {
        return numsSize;
    }

    // 2. 慢指针 k 从 2 开始
    // (这意味着 nums[0] 和 nums[1] 我们默认它们是合法的，直接保留)
    int k = 2;

    // 3. 快指针 i 从 2 开始遍历整个数组
    for (int i = 2; i < numsSize; i++) {
        // 核心逻辑：检查是否违反了"最多2个"的规则
        // 我们检查 nums[i] 是否和"新数组"的倒数第2个元素 (nums[k-2]) 相同
        // 如果不同，说明还没有凑齐3个一样的，可以录用
        if (nums[i] != nums[k-2]) {
            nums[k] = nums[i]; // 录用当前元素
            k++;               // 慢指针推进
        }
        // 如果相同，说明 nums[k-2] == nums[k-1] == nums[i]，
        // 这就是第3个重复元素了，跳过，不录用。
    }

    // 返回新数组的有效长度
    return k;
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
    printf(">>> 结果数组: ");
    printArray(nums, newLen);
    
    // 自动验证结果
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
    // 1出现3次 -> 保留2个; 2出现2次 -> 保留2个; 3出现1次 -> 保留1个
    int arr1[] = {1, 1, 1, 2, 2, 3};
    int exp1[] = {1, 1, 2, 2, 3};
    runTest(1, arr1, 6, 5, exp1);

    // Case 2: 更多重复 (LeetCode 示例 2)
    int arr2[] = {0, 0, 1, 1, 1, 1, 2, 3, 3};
    int exp2[] = {0, 0, 1, 1, 2, 3, 3};
    runTest(2, arr2, 9, 7, exp2);

    // Case 3: 只有两个元素 (边界测试)
    // 应该直接返回，不做任何操作
    int arr3[] = {1, 1};
    int exp3[] = {1, 1};
    runTest(3, arr3, 2, 2, exp3);

    // Case 4: 极端的重复
    // 所有的 3 只能留下两个
    int arr4[] = {3, 3, 3, 3, 3};
    int exp4[] = {3, 3};
    runTest(4, arr4, 5, 2, exp4);

    // Case 5: 没有任何重复
    int arr5[] = {1, 2, 3, 4, 5};
    int exp5[] = {1, 2, 3, 4, 5};
    runTest(5, arr5, 5, 5, exp5);

    // Case 6: 空数组 (安全测试)
    int arr6[] = {}; 
    int exp6[] = {};
    runTest(6, arr6, 0, 0, exp6);

    return 0;
}