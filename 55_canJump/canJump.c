#include <stdbool.h>

bool canJump(int* nums, int numsSize) {
    // 记录当前能到达的最远下标
    // 初始化为 0 更稳妥（从起点开始计算）
    int max = 0; 
    
    for (int i = 0; i < numsSize; i++) {
        // 1. 如果当前位置 i 已经超过了我们能到达的极限 max，
        // 说明前面出现了跨不过去的"大坑"（比如连续的 0），游戏结束
        if (i > max) {
            return false;
        }
        
        // 2. 更新最远可达距离
        // 从当前位置 i 起跳，能到达的最远下标是 i + nums[i]
        if (i + nums[i] > max) {
            max = i + nums[i];
        }
        
        // 3. 提前胜利判断（优化点）
        // 如果目前的最远距离已经覆盖了最后一个下标，直接判定成功
        if (max >= numsSize - 1) {
            return true;
        }
    }
    
    return true;
}