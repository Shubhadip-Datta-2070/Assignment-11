import React, { useMemo, useState } from "react";

import {
  Box,
  Grid,
  Card,
  CardContent,
  Typography,
  Button,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  TextField,
  Chip,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Stack,
  Divider
} from "@mui/material";

import {
  ShoppingCart,
  AttachMoney,
  People,
  Inventory,
  TrendingUp
} from "@mui/icons-material";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend
} from "recharts";


// SAMPLE DATA

const orders = [
  {
    id: "ORD-1001",
    customer: "John Smith",
    category: "Electronics",
    amount: 25000,
    sales: 2,
    status: "Completed",
    date: "2026-11-01"
  },
  {
    id: "ORD-1002",
    customer: "Sarah Wilson",
    category: "Clothing",
    amount: 4500,
    sales: 3,
    status: "Processing",
    date: "2026-11-03"
  },
  {
    id: "ORD-1003",
    customer: "David Brown",
    category: "Electronics",
    amount: 18000,
    sales: 1,
    status: "Pending",
    date: "2026-11-05"
  },
  {
    id: "ORD-1004",
    customer: "Emma Davis",
    category: "Furniture",
    amount: 12000,
    sales: 2,
    status: "Completed",
    date: "2026-11-07"
  },
  {
    id: "ORD-1005",
    customer: "Michael Lee",
    category: "Clothing",
    amount: 3200,
    sales: 4,
    status: "Cancelled",
    date: "2026-11-09"
  },
  {
    id: "ORD-1006",
    customer: "Sophia Taylor",
    category: "Electronics",
    amount: 35000,
    sales: 3,
    status: "Completed",
    date: "2026-11-10"
  },
  {
    id: "ORD-1007",
    customer: "James Wilson",
    category: "Furniture",
    amount: 15000,
    sales: 1,
    status: "Processing",
    date: "2026-11-12"
  },
  {
    id: "ORD-1008",
    customer: "Olivia Martin",
    category: "Clothing",
    amount: 6500,
    sales: 5,
    status: "Pending",
    date: "2026-11-15"
  }
];


// STATUS COLORS

const statusColors = {
  Completed: "#16a34a",
  Processing: "#2563eb",
  Pending: "#f59e0b",
  Cancelled: "#ef4444"
};


export default function App() {

  // FILTER STATES

  const [category, setCategory] = useState("All");
  const [status, setStatus] = useState("All");

  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");


  // FILTER ORDERS

  const filteredOrders = useMemo(() => {
    return orders.filter((order) => {

      const categoryMatch =
        category === "All" || order.category === category;

      const statusMatch =
        status === "All" || order.status === status;

      const startMatch =
        !startDate || order.date >= startDate;

      const endMatch =
        !endDate || order.date <= endDate;

      return (
        categoryMatch &&
        statusMatch &&
        startMatch &&
        endMatch
      );

    });
  }, [category, status, startDate, endDate]);


  // CALCULATE DASHBOARD METRICS

  const revenue = filteredOrders
    .reduce((sum, order) => sum + order.amount, 0);

  const sales = filteredOrders
    .reduce((sum, order) => sum + order.sales, 0);

  const totalOrders = filteredOrders.length;

  const customers = new Set(
    filteredOrders.map(order => order.customer)
  ).size;


  // STATUS DISTRIBUTION

  const statusData = ["Completed", "Processing", "Pending", "Cancelled"]
    .map((name) => ({
      name,
      value: filteredOrders.filter(
        order => order.status === name
      ).length
    }));


  // REVENUE TREND

  const trendData = Object.values(
    filteredOrders.reduce((acc, order) => {

      const date = order.date.slice(5);

      if (!acc[date]) {
        acc[date] = {
          date,
          revenue: 0,
          sales: 0
        };
      }

      acc[date].revenue += order.amount;
      acc[date].sales += order.sales;

      return acc;

    }, {})
  ).sort((a, b) => a.date.localeCompare(b.date));


  // STATUS CHIP

  const StatusChip = ({ value }) => (
    <Chip
      label={value}
      size="small"
      sx={{
        fontWeight: 600,
        color: statusColors[value],
        backgroundColor: `${statusColors[value]}18`
      }}
    />
  );


  // KPI CARD

  const StatCard = ({ title, value, icon, subtitle }) => (
    <Card
      elevation={0}
      sx={{
        borderRadius: 3,
        border: "1px solid #e5e7eb",
        height: "100%"
      }}
    >
      <CardContent>

        <Stack
          direction="row"
          justifyContent="space-between"
          alignItems="center"
        >

          <Box>
            <Typography color="text.secondary" variant="body2">
              {title}
            </Typography>

            <Typography
              variant="h4"
              fontWeight={700}
              sx={{ mt: 1 }}
            >
              {value}
            </Typography>

            <Typography
              variant="caption"
              color="text.secondary"
            >
              {subtitle}
            </Typography>

          </Box>

          <Box
            sx={{
              backgroundColor: "#eef2ff",
              color: "#4f46e5",
              borderRadius: 3,
              p: 1.5,
              display: "flex"
            }}
          >
            {icon}
          </Box>

        </Stack>

      </CardContent>
    </Card>
  );


  return (

    <Box sx={{
      display: "flex",
      minHeight: "100vh",
      backgroundColor: "#f8fafc"
    }}>

      {/* SIDEBAR */}

      <Box
        sx={{
          width: 240,
          backgroundColor: "#111827",
          color: "white",
          p: 3,
          display: { xs: "none", md: "block" }
        }}
      >

        <Typography variant="h5" fontWeight={700} mb={5}>
          OrderFlow.
        </Typography>

        <Typography
          variant="caption"
          color="#9ca3af"
          mb={2}
          display="block"
        >
          MAIN MENU
        </Typography>

        <Stack spacing={2}>

          <Button
            fullWidth
            sx={{
              color: "white",
              justifyContent: "flex-start",
              backgroundColor: "#374151"
            }}
          >
            <TrendingUp sx={{ mr: 2 }} />
            Dashboard
          </Button>

          <Button
            fullWidth
            sx={{
              color: "#9ca3af",
              justifyContent: "flex-start"
            }}
          >
            <ShoppingCart sx={{ mr: 2 }} />
            Orders
          </Button>

          <Button
            fullWidth
            sx={{
              color: "#9ca3af",
              justifyContent: "flex-start"
            }}
          >
            <People sx={{ mr: 2 }} />
            Customers
          </Button>

          <Button
            fullWidth
            sx={{
              color: "#9ca3af",
              justifyContent: "flex-start"
            }}
          >
            <Inventory sx={{ mr: 2 }} />
            Products
          </Button>

        </Stack>

      </Box>


      {/* MAIN CONTENT */}

      <Box sx={{
        flex: 1,
        p: { xs: 2, md: 4 },
        minWidth: 0
      }}>

        {/* HEADER */}

        <Stack
          direction={{ xs: "column", sm: "row" }}
          justifyContent="space-between"
          alignItems={{ sm: "center" }}
          mb={4}
          spacing={2}
        >

          <Box>
            <Typography variant="h4" fontWeight={700}>
              Dashboard
            </Typography>

            <Typography color="text.secondary">
              Welcome back! Here's your business overview.
            </Typography>
          </Box>

          <Button variant="contained">
            Download Report
          </Button>

        </Stack>


        {/* FILTERS */}

        <Card
          elevation={0}
          sx={{
            p: 2,
            borderRadius: 3,
            border: "1px solid #e5e7eb",
            mb: 3
          }}
        >

          <Typography fontWeight={600} mb={2}>
            Filter Data
          </Typography>

          <Grid container spacing={2}>

            <Grid item xs={12} sm={6} md={3}>
              <TextField
                label="Start Date"
                type="date"
                fullWidth
                size="small"
                InputLabelProps={{ shrink: true }}
                value={startDate}
                onChange={e => setStartDate(e.target.value)}
              />
            </Grid>

            <Grid item xs={12} sm={6} md={3}>
              <TextField
                label="End Date"
                type="date"
                fullWidth
                size="small"
                InputLabelProps={{ shrink: true }}
                value={endDate}
                onChange={e => setEndDate(e.target.value)}
              />
            </Grid>

            <Grid item xs={12} sm={6} md={3}>
              <FormControl fullWidth size="small">

                <InputLabel>Category</InputLabel>

                <Select
                  value={category}
                  label="Category"
                  onChange={e => setCategory(e.target.value)}
                >

                  <MenuItem value="All">All Categories</MenuItem>
                  <MenuItem value="Electronics">Electronics</MenuItem>
                  <MenuItem value="Clothing">Clothing</MenuItem>
                  <MenuItem value="Furniture">Furniture</MenuItem>

                </Select>

              </FormControl>
            </Grid>

            <Grid item xs={12} sm={6} md={3}>
              <FormControl fullWidth size="small">

                <InputLabel>Status</InputLabel>

                <Select
                  value={status}
                  label="Status"
                  onChange={e => setStatus(e.target.value)}
                >

                  <MenuItem value="All">All Statuses</MenuItem>
                  <MenuItem value="Completed">Completed</MenuItem>
                  <MenuItem value="Processing">Processing</MenuItem>
                  <MenuItem value="Pending">Pending</MenuItem>
                  <MenuItem value="Cancelled">Cancelled</MenuItem>

                </Select>

              </FormControl>
            </Grid>

          </Grid>

          <Button
            size="small"
            sx={{ mt: 2 }}
            onClick={() => {
              setCategory("All");
              setStatus("All");
              setStartDate("");
              setEndDate("");
            }}
          >
            Reset Filters
          </Button>

        </Card>


        {/* KPI CARDS */}

        <Grid container spacing={3} mb={3}>

          <Grid item xs={12} sm={6} lg={3}>
            <StatCard
              title="Total Revenue"
              value={`₹${revenue.toLocaleString("en-IN")}`}
              subtitle="Revenue generated"
              icon={<AttachMoney />}
            />
          </Grid>

          <Grid item xs={12} sm={6} lg={3}>
            <StatCard
              title="Total Sales"
              value={sales}
              subtitle="Products sold"
              icon={<TrendingUp />}
            />
          </Grid>

          <Grid item xs={12} sm={6} lg={3}>
            <StatCard
              title="Total Orders"
              value={totalOrders}
              subtitle="Orders received"
              icon={<ShoppingCart />}
            />
          </Grid>

          <Grid item xs={12} sm={6} lg={3}>
            <StatCard
              title="Customers"
              value={customers}
              subtitle="Unique customers"
              icon={<People />}
            />
          </Grid>

        </Grid>


        {/* CHARTS */}

        <Grid container spacing={3} mb={3}>

          {/* LINE CHART */}

          <Grid item xs={12} lg={8}>

            <Card
              elevation={0}
              sx={{
                borderRadius: 3,
                border: "1px solid #e5e7eb",
                height: 400
              }}
            >

              <CardContent>

                <Typography variant="h6" fontWeight={700}>
                  Revenue & Sales Trend
                </Typography>

                <Typography color="text.secondary" variant="body2">
                  Revenue generated and products sold over time
                </Typography>

                <Box sx={{ height: 310, mt: 2 }}>

                  <ResponsiveContainer width="100%" height="100%">

                    <LineChart data={trendData}>

                      <CartesianGrid strokeDasharray="3 3" />

                      <XAxis dataKey="date" />

                      <YAxis />

                      <Tooltip />

                      <Legend />

                      <Line
                        type="monotone"
                        dataKey="revenue"
                        name="Revenue (₹)"
                        stroke="#4f46e5"
                        strokeWidth={3}
                        dot={{ r: 4 }}
                      />

                      <Line
                        type="monotone"
                        dataKey="sales"
                        name="Sales"
                        stroke="#16a34a"
                        strokeWidth={3}
                        dot={{ r: 4 }}
                      />

                    </LineChart>

                  </ResponsiveContainer>

                </Box>

              </CardContent>

            </Card>

          </Grid>


          {/* PIE CHART */}

          <Grid item xs={12} lg={4}>

            <Card
              elevation={0}
              sx={{
                borderRadius: 3,
                border: "1px solid #e5e7eb",
                height: 400
              }}
            >

              <CardContent>

                <Typography variant="h6" fontWeight={700}>
                  Order Status
                </Typography>

                <Typography color="text.secondary" variant="body2">
                  Distribution of order statuses
                </Typography>

                <Box sx={{ height: 260 }}>

                  <ResponsiveContainer width="100%" height="100%">

                    <PieChart>

                      <Pie
                        data={statusData.filter(item => item.value > 0)}
                        dataKey="value"
                        nameKey="name"
                        cx="50%"
                        cy="50%"
                        outerRadius={90}
                        label
                      >

                        {statusData.map((entry, index) => (

                          <Cell
                            key={index}
                            fill={statusColors[entry.name]}
                          />

                        ))}

                      </Pie>

                      <Tooltip />
                      <Legend />

                    </PieChart>

                  </ResponsiveContainer>

                </Box>

              </CardContent>

            </Card>

          </Grid>

        </Grid>


        {/* STATUS INDICATORS */}

        <Card
          elevation={0}
          sx={{
            borderRadius: 3,
            border: "1px solid #e5e7eb",
            mb: 3
          }}
        >

          <CardContent>

            <Typography variant="h6" fontWeight={700} mb={3}>
              Order Status Overview
            </Typography>

            <Grid container spacing={2}>

              {statusData.map(item => (

                <Grid item xs={6} md={3} key={item.name}>

                  <Box
                    sx={{
                      p: 2,
                      borderRadius: 2,
                      backgroundColor: `${statusColors[item.name]}12`
                    }}
                  >

                    <Stack direction="row" alignItems="center" spacing={1}>

                      <Box
                        sx={{
                          width: 10,
                          height: 10,
                          borderRadius: "50%",
                          backgroundColor: statusColors[item.name]
                        }}
                      />

                      <Typography variant="body2" fontWeight={600}>
                        {item.name}
                      </Typography>

                    </Stack>

                    <Typography variant="h4" fontWeight={700} mt={1}>
                      {item.value}
                    </Typography>

                  </Box>

                </Grid>

              ))}

            </Grid>

          </CardContent>

        </Card>


        {/* RECENT ORDERS */}

        <Card
          elevation={0}
          sx={{
            borderRadius: 3,
            border: "1px solid #e5e7eb"
          }}
        >

          <CardContent>

            <Typography variant="h6" fontWeight={700}>
              Recent Orders
            </Typography>

            <Typography
              color="text.secondary"
              variant="body2"
              mb={3}
            >
              Latest customer transactions
            </Typography>

            <TableContainer component={Paper} elevation={0}>

              <Table>

                <TableHead>

                  <TableRow sx={{ backgroundColor: "#f8fafc" }}>

                    <TableCell>Order ID</TableCell>
                    <TableCell>Customer</TableCell>
                    <TableCell>Category</TableCell>
                    <TableCell>Amount</TableCell>
                    <TableCell>Date</TableCell>
                    <TableCell>Status</TableCell>

                  </TableRow>

                </TableHead>

                <TableBody>

                  {[...filteredOrders]
                    .sort((a, b) => b.date.localeCompare(a.date))
                    .slice(0, 5)
                    .map(order => (

                      <TableRow key={order.id} hover>

                        <TableCell>{order.id}</TableCell>

                        <TableCell>{order.customer}</TableCell>

                        <TableCell>{order.category}</TableCell>

                        <TableCell>
                          ₹{order.amount.toLocaleString("en-IN")}
                        </TableCell>

                        <TableCell>{order.date}</TableCell>

                        <TableCell>
                          <StatusChip value={order.status} />
                        </TableCell>

                      </TableRow>

                    ))}

                  {filteredOrders.length === 0 && (

                    <TableRow>
                      <TableCell colSpan={6} align="center">
                        No orders found for the selected filters.
                      </TableCell>
                    </TableRow>

                  )}

                </TableBody>

              </Table>

            </TableContainer>

          </CardContent>

        </Card>

      </Box>

    </Box>

  );

}