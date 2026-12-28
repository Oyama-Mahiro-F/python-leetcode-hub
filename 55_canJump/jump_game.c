#include <stdio.h>
#include <stdbool.h> // 【关键】C语言使用 bool 必须包含此头文件

// ==========================================
// 辅助函数：运行并打印测试结果
bool canJump(int* nums, int numsSize);
// ==========================================
void runTest(int testId, int* nums, int numsSize, bool expected) {
    printf("--------------------------------------------------\n");
    printf("测试用例 %d:\n", testId);
    printf("数组内容: [");
    for (int i = 0; i < numsSize; i++) {
        printf("%d", nums[i]);
        if (i < numsSize - 1) {
            printf(", ");
        }
    }
    printf("]\n");

    // 【调用演示】在这里通过 bool 变量接收函数调用的返回值
    bool result = canJump(nums, numsSize);

    // C语言没有直接打印 bool 值的占位符，通常用三目运算符转成字符串打印
    printf(">>> 预期结果: %s\n", expected ? "true" : "false");
    printf(">>> 实际结果: %s\n", result ? "true" : "false");

    // 验证结果
    if (result == expected) {
        printf("状态: ✅ 通过 (PASS)\n");
    } else {
        printf("状态: ❌ 失败 (FAIL)\n");
    }
}

// ==========================================
// 主函数
// ==========================================
int main() {
    // 测试用例 1: 经典成功案例
    // 步骤: 0位置跳1步到下标1 -> 1位置跳3步到最后
    int arr1[] = {2, 3, 1, 1, 4};
    runTest(1, arr1, 5, true);

    // 测试用例 2: 经典失败案例 (遇到 0 卡死)
    // 步骤: 无论怎么跳，最多只能走到下标3(值为0的位置)，再也动不了了
    int arr2[] = {3, 2, 1, 0, 4};
    runTest(2, arr2, 5, false);

    // 测试用例 3: 边界情况 (只有一个元素)
    // 起点就是终点，不用跳就已经成功了
    int arr3[] = {0};
    runTest(3, arr3, 1, true);
    
    // 测试用例 4: 数组里有 0，但能跨过去
    // 步骤: 在下标0获得最大油量3，直接跨过了下标1的0
    int arr4[] = {3, 0, 0, 0};
    runTest(4, arr4, 4, true);

    return 0;
}