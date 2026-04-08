
import React, { useState, useEffect } from 'react';
import { 
  Table, Form, Input, Button, Card, Row, Col, 
  Select, Radio, Checkbox, DatePicker, Switch, 
  Rate, Slider, Space, Tag, message, Popconfirm,InputNumber 
} from 'antd';
import { 
  UserOutlined, MailOutlined, EnvironmentOutlined, 
  EditOutlined, DeleteOutlined, PlusOutlined 
} from '@ant-design/icons';
import dayjs from 'dayjs';
import { getMembers, addMember, updateMember, deleteMember } from '../services/api';

const { TextArea } = Input;
import { Typography, Divider } from 'antd';
const { Title, Text } = Typography;

const Dashboard = () => {
  const [form] = Form.useForm();
  const [members, setMembers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [editingId, setEditingId] = useState(null);

  // Fetch all members
  const fetchMembers = async () => {
    setLoading(true);
    try {
      const res = await getMembers();
      setMembers(res.data);
    } catch (err) {
      message.error("Problen Data load");
    }
    setLoading(false);
  };

  useEffect(() => { fetchMembers(); }, []);

  // Form Submit (Create or Update)
  const onFinish = async (values) => {
    // Date format conversion for Backend
    const formattedValues = {
      ...values,
      joining_date: values.joining_date.format('YYYY-MM-DD'),
    };

    try {
      if (editingId) {
        await updateMember(editingId, formattedValues);
        message.success("Member update !");
      } else {
        await addMember(formattedValues);
        message.success("New member add !");
      }
      form.resetFields();
      setEditingId(null);
      fetchMembers();
    } catch (err) {
      message.error("Error! Check Pls.");
    }
  };

  // Edit Action
  const handleEdit = (record) => {
    setEditingId(record.id);
    form.setFieldsValue({
      ...record,
      joining_date: dayjs(record.joining_date),
    });
  };

  // Table Columns Setup
  const columns = [
    { title: 'Name', dataIndex: 'full_name', key: 'full_name', render: (text) => <b>{text}</b> },
    { title: 'Email', dataIndex: 'email', key: 'email' },
    { title: 'Dept', dataIndex: 'department', key: 'department', render: (dept) => <Tag color="blue">{dept}</Tag> },
    { 
      title: 'Status', 
      dataIndex: 'is_active', 
      render: (active) => <Tag color={active ? 'green' : 'red'}>{active ? 'Active' : 'Inactive'}</Tag> 
    },
    {
      title: 'Actions',
      render: (_, record) => (
        <Space>
          <Button icon={<EditOutlined />} onClick={() => handleEdit(record)} />
          <Popconfirm title="Sure?" onConfirm={async () => {
            await deleteMember(record.id);
            message.success("Deleted!");
            fetchMembers();
          }}>
            <Button danger icon={<DeleteOutlined />} />
          </Popconfirm>
        </Space>
      ),
    },
  ];

  return (
    <div style={{ padding: '24px', background: '#f5f5f5', minHeight: '100vh' }}>
        <div style={{ marginBottom: '32px' }}>
            <Title level={1} style={{ margin: 0, color: '#001529' }}>
                Team Management Portal
            </Title>
            <Text type="secondary" style={{ fontSize: '18px' }}>
                Efficiently manage your members, roles, and skills in one place.
            </Text>
        </div>
      <Row gutter={24}>
        {/* --- LEFT: TABLE --- */}
        <Col xs={24} lg={14}>
          <Card title="Member Directory" 
                className="glass-card" 
                bordered={false}
          >
            <Table 
              columns={columns} 
              dataSource={members} 
              rowKey="id" 
              loading={loading}
              pagination={{ pageSize: 6 }}
            />
          </Card>
        </Col>

        {/* --- RIGHT: THE MEGA FORM --- */}
        <Col xs={24} lg={10}>
          <Card 
            title={editingId ? "Edit Member" : "Add New Member"} 
            extra={editingId && <Button onClick={() => {setEditingId(null); form.resetFields();}}>Cancel</Button>}
            bordered={false}
          >
            <Form form={form} layout="vertical" onFinish={onFinish}>
              <Row gutter={16}>
                <Col span={12}>
                  <Form.Item name="full_name" label="Full Name" rules={[{ required: true }]}>
                    <Input prefix={<UserOutlined />} placeholder="Subhro Dev" />
                  </Form.Item>
                </Col>
                <Col span={12}>
                  <Form.Item name="email" label="Email" rules={[{ required: true, type: 'email' }]}>
                    <Input prefix={<MailOutlined />} placeholder="email@test.com" />
                  </Form.Item>
                </Col>
              </Row>

              <Row gutter={16}>
                <Col span={8}>
					<Form.Item 
						name="age" 
						label="Age" 
						rules={[
							{ required: true, message: 'Please enter age!' },
							{ type: 'number', min: 18, max: 100, message: 'Age must be between 18 and 100' }
						]}
						>
						<InputNumber style={{ width: '100%' }} min={1} placeholder="18" />
					</Form.Item>
                </Col>
                <Col span={16}>
                  <Form.Item name="gender" label="Gender" rules={[{ required: true }]}>
                    <Radio.Group>
                      <Radio value="Male">Male</Radio>
                      <Radio value="Female">Female</Radio>
                      <Radio value="Other">Other</Radio>
                    </Radio.Group>
                  </Form.Item>
                </Col>
              </Row>

              <Form.Item name="department" label="Department" rules={[{ required: true }]}>
                <Select placeholder="Select Department">
                  <Select.Option value="IT">IT Engineering</Select.Option>
                  <Select.Option value="HR">Human Resources</Select.Option>
                  <Select.Option value="Sales">Sales & Marketing</Select.Option>
                </Select>
              </Form.Item>

              <Form.Item name="skills" label="Skills (Checkbox Group)">
                <Checkbox.Group options={['React', 'FastAPI', 'MongoDB', 'Python', 'Docker']} />
              </Form.Item>

              <Row gutter={16}>
                <Col span={12}>
                  <Form.Item name="joining_date" label="Joining Date" rules={[{ required: true }]}>
                    <DatePicker style={{ width: '100%' }} />
                  </Form.Item>
                </Col>
                <Col span={12}>
                  <Form.Item name="is_active" label="Active Status" valuePropName="checked">
                    <Switch checkedChildren="Active" unCheckedChildren="Inactive" />
                  </Form.Item>
                </Col>
              </Row>

              <Form.Item name="experience_level" label="Experience Level (Stars)">
                <Rate />
              </Form.Item>

              <Form.Item name="expected_salary" label="Expected Salary (Slider)">
                <Slider min={10000} max={150000} step={5000} />
              </Form.Item>

              <Form.Item name="address" label="Address">
                <TextArea prefix={<EnvironmentOutlined />} rows={2} placeholder="Full Address..." />
              </Form.Item>

              <Form.Item>
                <Button type="primary" htmlType="submit" block icon={editingId ? <EditOutlined /> : <PlusOutlined />}>
                  {editingId ? "Update Member" : "Register Member"}
                </Button>
              </Form.Item>
            </Form>
          </Card>
        </Col>
      </Row>
    </div>
  );
};

export default Dashboard;