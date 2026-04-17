def solve_euler(f, x0, y0, h, xn):

    steps = []
    x = x0
    y = y0

    while x <= xn:
        steps.append({"x": round(x,4), "y": round(y,4)})
        y = y + h * f(x, y)
        x = x + h

    return y, steps