#include <iostream>
#include <vector>
#include <cassert> // 用于断言测试结果

using namespace std;

// 这里放入 Solution 类 (使用最优的逆向双指针法)
class Solution {
public:
    void merge(vector<int>& nums1, int m, vector<int>& nums2, int n) {
        int i = m - 1;      // nums1 有效部分末尾
        int j = n - 1;      // nums2 末尾
        int k = m + n - 1;  // nums1 总长度末尾

        while (i >= 0 && j >= 0) {
            if (nums1[i] > nums2[j]) {
                nums1[k--] = nums1[i--];
            } else {
                nums1[k--] = nums2[j--];
            }
        }
        while (j >= 0) {
            nums1[k--] = nums2[j--];
        }
    }
};

// 辅助函数：打印 vector
void printVector(const vector<int>& v) {
    cout << "[";
    for (int i = 0; i < v.size(); ++i) {
        cout << v[i] << (i < v.size() - 1 ? ", " : "");
    }
    cout << "]";
}

// 辅助函数：运行单个测试用例
void runTest(int testID, vector<int> nums1, int m, vector<int> nums2, int n, vector<int> expected) {
    Solution sol;
    
    cout << "--------------------------------------------------" << endl;
    cout << "测试用例 " << testID << ":" << endl;
    cout << "输入 nums1: "; printVector(nums1); 
    cout << " (m=" << m << ")" << endl;
    cout << "输入 nums2: "; printVector(nums2); 
    cout << " (n=" << n << ")" << endl;

    // 执行合并
    sol.merge(nums1, m, nums2, n);

    cout << "预期结果:   "; printVector(expected); cout << endl;
    cout << "实际结果:   "; printVector(nums1); cout << endl;

    // 检查结果是否正确
    if (nums1 == expected) {
        cout << ">>> 状态: 通过 (PASS)" << endl;
    } else {
        cout << ">>> 状态: 失败 (FAIL)" << endl;
    }
    cout << "--------------------------------------------------" << endl;
}

int main() {
    // 测试用例 1: 标准情况 (LeetCode 示例 1)
    // nums1 = [1,2,3,0,0,0], m = 3
    // nums2 = [2,5,6],       n = 3
    runTest(1, 
            {1, 2, 3, 0, 0, 0}, 3, 
            {2, 5, 6}, 3, 
            {1, 2, 2, 3, 5, 6});

    // 测试用例 2: nums2 为空 (LeetCode 示例 2)
    // nums1 = [1], m = 1
    // nums2 = [],  n = 0
    runTest(2, 
            {1}, 1, 
            {}, 0, 
            {1});

    // 测试用例 3: nums1 为空 (但有空间) (LeetCode 示例 3)
    // nums1 = [0], m = 0
    // nums2 = [1], n = 1
    runTest(3, 
            {0}, 0, 
            {1}, 1, 
            {1});

    // 测试用例 4: nums2 的元素比 nums1 都小
    // nums1 = [4,5,6,0,0,0], m = 3
    // nums2 = [1,2,3],       n = 3
    runTest(4, 
            {4, 5, 6, 0, 0, 0}, 3, 
            {1, 2, 3}, 3, 
            {1, 2, 3, 4, 5, 6});

    // 测试用例 5: 乱序插入
    // nums1 = [2,0], m = 1
    // nums2 = [1],   n = 1
    runTest(5, 
            {2, 0}, 1, 
            {1}, 1, 
            {1, 2});

    return 0;
}