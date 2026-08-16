package com.example;

import java.io.IOException;
import javax.servlet.ServletException;
import javax.servlet.http.HttpServlet;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

public class AuthServlet extends HttpServlet {
    private static final long serialVersionUID = 1L;

    @Override
    protected void doPost(HttpServletRequest req, HttpServletResponse resp) throws ServletException, IOException {
        req.setCharacterEncoding("UTF-8");
        String action = req.getParameter("action");
        if (action == null) action = "login";

        if ("signup".equalsIgnoreCase(action)) {
            String name = req.getParameter("name");
            String email = req.getParameter("email");
            String password = req.getParameter("password");

            System.out.println("[AuthServlet] Signup received - name=" + name + ", email=" + email);

            req.getSession().setAttribute("user", email);
            resp.sendRedirect(req.getContextPath() + "/dashboard.html");
            return;
        }

        // default: login
        String username = req.getParameter("username");
        String password = req.getParameter("password");

        System.out.println("[AuthServlet] Login attempt - username=" + username);

        if (username != null && !username.isEmpty()) {
            req.getSession().setAttribute("user", username);
            resp.sendRedirect(req.getContextPath() + "/dashboard.html");
        } else {
            resp.sendRedirect(req.getContextPath() + "/login.html?error=1");
        }
    }

    @Override
    protected void doGet(HttpServletRequest req, HttpServletResponse resp) throws ServletException, IOException {
        resp.sendError(HttpServletResponse.SC_METHOD_NOT_ALLOWED, "GET not supported. Use POST.");
    }
}
