import numpy as np

def solve_gauss(matrix, rhs):
    A = np.array(matrix, dtype=float)
    b = np.array(rhs, dtype=float)

    try:
        solution = np.linalg.solve(A, b)
        return solution.tolist()
    except:
        return None